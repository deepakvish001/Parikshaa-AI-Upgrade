import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

class Librarian {
    private final ReentrantLock[] shelves;

    Librarian(ReentrantLock[] shelves) {
        this.shelves = shelves;
    }

    private final ReentrantLock all = new ReentrantLock();

    void work(int[] ids, Runnable job) {
        all.lock();
        try {
            inside(ids, job);
        } finally {
            all.unlock();
        }
    }

    private void inside(int[] ids, Runnable job) {
        int[] order = ids.clone();
        Arrays.sort(order);
        int got = 0;
        try {
            while (got < order.length) {
                shelves[order[got]].lock();
                got++;
            }
            job.run();
        } finally {
            while (got > 0) shelves[order[--got]].unlock();
        }
    }

    boolean tryWork(int[] ids, Runnable job) {
        int[] order = ids.clone();
        Arrays.sort(order);
        int got = 0;
        try {
            while (got < order.length) {
                if (!shelves[order[got]].tryLock()) return false;
                got++;
            }
            job.run();
            return true;
        } finally {
            while (got > 0) shelves[order[--got]].unlock();
        }
    }
}

public class Main {
    static final class Round {
        final Thread[] pair = new Thread[2];
        final boolean[] arrived = new boolean[2];

        int who(Thread t) {
            return t == pair[0] ? 0 : t == pair[1] ? 1 : -1;
        }
    }

    static volatile Round armed;
    static ReentrantLock[] locks;

    // After a librarian's first lock, wait until the other one has a lock of its own or is waiting.
    static void meet() {
        Round r = armed;
        if (r == null) return;
        int me = r.who(Thread.currentThread());
        if (me < 0) return;
        synchronized (r.arrived) {
            if (r.arrived[me]) return;
            r.arrived[me] = true;
        }
        Thread other = r.pair[1 - me];
        long end = System.nanoTime() + 800_000_000L;
        int calm = 0;
        while (System.nanoTime() < end && calm < 8) {
            synchronized (r.arrived) {
                if (r.arrived[1 - me]) return;
            }
            for (ReentrantLock l : locks) if (l.hasQueuedThread(other)) return;
            Thread.State state = other.getState();
            calm = state == Thread.State.RUNNABLE || state == Thread.State.NEW ? 0 : calm + 1;
            LockSupport.parkNanos(1_000_000L);
        }
    }

    static final class Shelf extends ReentrantLock {
        @Override public void lock() {
            super.lock();
            meet();
        }
        @Override public void lockInterruptibly() throws InterruptedException {
            super.lockInterruptibly();
            meet();
        }
        @Override public boolean tryLock() {
            boolean ok = super.tryLock();
            meet();
            return ok;
        }
        @Override public boolean tryLock(long time, TimeUnit unit) throws InterruptedException {
            boolean ok = super.tryLock(time, unit);
            meet();
            return ok;
        }
    }

    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static Thread daemon(Runnable r) {
        Thread t = new Thread(r);
        t.setDaemon(true);
        t.setUncaughtExceptionHandler((thread, x) -> { });
        return t;
    }

    static void finish(Thread t) throws InterruptedException {
        t.join(1500);
        if (t.isAlive()) stuck();
    }

    static int[] list(In in) throws IOException {
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        return a;
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int s = in.nextInt(), q = in.nextInt();
        locks = new ReentrantLock[s];
        for (int i = 0; i < s; i++) locks[i] = new Shelf();
        Librarian librarian = new Librarian(locks.clone());
        AtomicIntegerArray used = new AtomicIntegerArray(s);
        StringBuilder out = new StringBuilder();
        for (int step = 0; step < q; step++) {
            char kind = in.next().charAt(0);
            if (kind == 'W' || kind == 'I') {
                int[][] want = {list(in), list(in)};
                AtomicBoolean unlocked = new AtomicBoolean(), apart = new AtomicBoolean();
                CountDownLatch inside = new CountDownLatch(2);
                Round round = new Round();
                for (int w = 0; w < 2; w++) {
                    int[] ids = want[w];
                    round.pair[w] = daemon(() -> librarian.work(ids.clone(), () -> {
                        for (int x : ids) {
                            if (!locks[x].isHeldByCurrentThread()) unlocked.set(true);
                            used.incrementAndGet(x);
                        }
                        if (kind == 'I') {
                            inside.countDown();
                            try {
                                if (!inside.await(600, TimeUnit.MILLISECONDS)) apart.set(true);
                            } catch (InterruptedException e) {
                                throw new RuntimeException(e);
                            }
                        }
                    }));
                }
                if (kind == 'W') armed = round;
                round.pair[0].start();
                round.pair[1].start();
                finish(round.pair[0]);
                finish(round.pair[1]);
                armed = null;
                if (kind == 'W') out.append(unlocked.get() ? "W unlocked" : "W ok");
                else out.append(apart.get() ? "I apart" : "I together");
            } else if (kind == 'T') {
                int[] busy = list(in), want = list(in);
                CountDownLatch held = new CountDownLatch(1), release = new CountDownLatch(1);
                Thread holder = daemon(() -> {
                    for (int x : busy) locks[x].lock();
                    held.countDown();
                    try {
                        release.await();
                    } catch (InterruptedException e) {
                        return;
                    }
                    for (int x : busy) locks[x].unlock();
                });
                holder.start();
                if (!held.await(1500, TimeUnit.MILLISECONDS)) stuck();
                String[] got = {"crash"};
                Thread worker = daemon(() -> got[0] = String.valueOf(librarian.tryWork(want.clone(), () -> {
                    for (int x : want) {
                        if (!locks[x].isHeldByCurrentThread()) got[0] = "unlocked";
                        used.incrementAndGet(x);
                    }
                })));
                worker.start();
                finish(worker);
                release.countDown();
                finish(holder);
                out.append("T ").append(got[0]);
            } else {
                int which = in.nextInt();
                int[] want = list(in);
                String[] got = {"lost"};
                Thread worker = daemon(() -> {
                    Runnable job = () -> {
                        throw new IllegalStateException("torn page");
                    };
                    try {
                        if (which == 0) librarian.work(want.clone(), job);
                        else librarian.tryWork(want.clone(), job);
                    } catch (IllegalStateException e) {
                        got[0] = "thrown";
                    }
                });
                worker.start();
                finish(worker);
                out.append("E ").append(got[0]);
            }
            for (ReentrantLock l : locks) {
                if (l.isLocked()) {
                    out.append(" leak");
                    break;
                }
            }
            out.append('\n');
        }
        for (int i = 0; i < s; i++) out.append(used.get(i)).append(i + 1 < s ? " " : "\n");
        System.out.print(out);
        System.out.flush();
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
