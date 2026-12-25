import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

public class Main {
    static class CountingLock extends ReentrantLock {
        final List<Condition> made = new ArrayList<>();

        @Override
        public Condition newCondition() {
            Condition c = super.newCondition();
            made.add(c);
            return c;
        }
    }

    static class Franker {
        private final ReentrantLock lock;
        private final Condition speedTurn, ordinaryTurn;
        private final int k;
        private int speedWaiting, ordinaryWaiting, streak;
        private boolean busy, speedGranted, ordinaryGranted;

        Franker(ReentrantLock lock, int k) {
            this.lock = lock;
            this.k = k;
            speedTurn = lock.newCondition();
            ordinaryTurn = lock.newCondition();
        }

        void enter(boolean speed) throws InterruptedException {
            lock.lock();
            try {
                if (!busy) {
                    busy = true;
                    return;
                }
                if (speed) {
                    speedWaiting++;
                    if (!speedGranted) speedTurn.await();
                    speedGranted = false;
                } else {
                    ordinaryWaiting++;
                    if (!ordinaryGranted) ordinaryTurn.await();
                    ordinaryGranted = false;
                }
            } finally {
                lock.unlock();
            }
        }

        void leave() {
            lock.lock();
            try {
                boolean both = speedWaiting > 0 && ordinaryWaiting > 0;
                if (speedWaiting > 0 && !(both && streak >= k)) {
                    streak = both ? streak + 1 : 0;
                    speedWaiting--;
                    speedGranted = true;
                    speedTurn.signalAll();
                } else if (ordinaryWaiting > 0) {
                    streak = 0;
                    ordinaryWaiting--;
                    ordinaryGranted = true;
                    ordinaryTurn.signalAll();
                } else {
                    streak = 0;
                    busy = false;
                }
            } finally {
                lock.unlock();
            }
        }
    }

    static final StringBuilder OUT = new StringBuilder();
    static final List<Person> ENTERED = Collections.synchronizedList(new ArrayList<>());
    static final List<Person> ALL = new ArrayList<>();

    static void stop(String why) {
        System.out.print(OUT);
        System.out.println(why);
        System.out.flush();
        System.exit(0);
    }

    static class Person extends Thread {
        final Franker franker;
        final boolean speed;
        final CountDownLatch done = new CountDownLatch(1);
        volatile boolean crashed;

        Person(Franker franker, boolean speed) {
            this.franker = franker;
            this.speed = speed;
            setDaemon(true);
        }

        @Override
        public void run() {
            try {
                franker.enter(speed);
                ENTERED.add(this);
                done.await();
                franker.leave();
            } catch (Throwable e) {
                crashed = true;
            }
        }
    }

    static boolean calmOnce(ReentrantLock lock) {
        if (lock.isLocked() || lock.hasQueuedThreads()) return false;
        for (Person p : ALL) {
            Thread.State s = p.getState();
            if (s != Thread.State.WAITING && s != Thread.State.TERMINATED) return false;
        }
        return !lock.isLocked() && !lock.hasQueuedThreads();
    }

    static void calm(ReentrantLock lock, long end) throws InterruptedException {
        int seen = 0;
        while (seen < 3) {
            if (System.nanoTime() > end) stop("STUCK");
            if (calmOnce(lock)) seen++;
            else seen = 0;
            Thread.sleep(0, 100000);
        }
    }

    public static void main(String[] args) throws Exception {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String[] head = in.readLine().trim().split(" ");
        int k = Integer.parseInt(head[0]);
        int q = Integer.parseInt(head[1]);
        CountingLock lock = new CountingLock();
        Franker franker = new Franker(lock, k);
        if (lock.made.size() != 2) stop("make two conditions of the lock in the constructor");
        for (int i = 0; i < q; i++) {
            String op = in.readLine().trim();
            long end = System.nanoTime() + 1_500_000_000L;
            if (op.equals("D")) {
                if (!ENTERED.isEmpty()) {
                    Person p = ENTERED.remove(0);
                    p.done.countDown();
                    p.join(1500);
                    if (p.isAlive()) stop("STUCK");
                    if (p.crashed) stop("crash");
                }
            } else {
                Person p = new Person(franker, op.equals("S"));
                ALL.add(p);
                p.start();
            }
            calm(lock, end);
            for (Iterator<Person> it = ALL.iterator(); it.hasNext(); ) {
                Person p = it.next();
                if (p.crashed) stop("crash");
                if (!p.isAlive()) it.remove();
            }
            if (ENTERED.size() > 1) stop("two people at the machine");
            lock.lock();
            int speed, ordinary;
            try {
                speed = lock.getWaitQueueLength(lock.made.get(0));
                ordinary = lock.getWaitQueueLength(lock.made.get(1));
            } finally {
                lock.unlock();
            }
            String at = ENTERED.isEmpty() ? "-" : ENTERED.get(0).speed ? "S" : "O";
            OUT.append(at).append(' ').append(speed).append(' ').append(ordinary).append('\n');
        }
        System.out.print(OUT);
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
