import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

class Worker {
    static final ThreadLocal<Worker> CURRENT = new ThreadLocal<>();
    Shed[] sheds;
    Thread thread;
    Worker partner;
    boolean apart;
    boolean met;
    int held;
    volatile boolean holds;

    void meet() {
        long end = System.nanoTime() + 500_000_000L;
        int calm = 0;
        while (System.nanoTime() < end) {
            if (partner.holds) return;
            if (!apart) {
                for (Shed s : partner.sheds) if (s.queued(partner.thread)) return;
                Thread.State state = partner.thread.getState();
                calm = state == Thread.State.BLOCKED || state == Thread.State.WAITING ? calm + 1 : 0;
                if (calm > 5) return;
            }
            try {
                Thread.sleep(1);
            } catch (InterruptedException e) {
                return;
            }
        }
        if (apart) Main.fail("SEPARATE ORDERS WAITED FOR EACH OTHER");
    }
}

class Shed {
    private final int id;
    long sacks;
    private final ReentrantLock guard = new ReentrantLock();

    Shed(int id, long sacks) {
        this.id = id;
        this.sacks = sacks;
    }

    int id() {
        return id;
    }

    boolean queued(Thread t) {
        return guard.hasQueuedThread(t);
    }

    boolean free() {
        return !guard.isLocked();
    }

    void lock() {
        try {
            if (!guard.tryLock(600, TimeUnit.MILLISECONDS)) Main.fail("DEADLOCK");
        } catch (InterruptedException e) {
            Main.fail("INTERRUPTED");
        }
        Worker w = Worker.CURRENT.get();
        if (w == null) return;
        w.held++;
        if (w.partner != null && !w.met) {
            w.met = true;
            w.holds = true;
            w.meet();
        }
    }

    void unlock() {
        guard.unlock();
        Worker w = Worker.CURRENT.get();
        if (w != null) w.held--;
    }

    void add(long more) {
        Worker w = Worker.CURRENT.get();
        if (w == null) Main.fail("ADDED ON ANOTHER THREAD");
        for (Shed s : w.sheds) if (!s.guard.isHeldByCurrentThread()) Main.fail("NOT LOCKED");
        sacks += more;
    }
}

class Farm {
    static void gather(Shed into, Shed[] from, int qty) {
        Shed[] all = Arrays.copyOf(from, from.length + 1);
        all[from.length] = into;
        Shed[] given = new Shed[all.length];
        given[0] = into;
        System.arraycopy(from, 0, given, 1, from.length);
        Arrays.sort(given, 1, given.length, Comparator.comparingInt(Shed::id));
        all = given;
        for (Shed s : all) s.lock();
        try {
            for (Shed s : from) s.add(-qty);
            into.add((long) qty * from.length);
        } finally {
            for (Shed s : all) s.unlock();
        }
    }
}

public class Main {
    static void fail(String why) {
        System.out.println(why);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void run(Worker w, Shed into, Shed[] from, int qty) {
        Worker.CURRENT.set(w);
        w.thread = Thread.currentThread();
        Farm.gather(into, from, qty);
        if (w.held != 0) fail("LEFT LOCKED");
        w.holds = true;
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int s = in.nextInt(), q = in.nextInt();
        Shed[] sheds = new Shed[s + 1];
        for (int i = 1; i <= s; i++) sheds[i] = new Shed(i, in.nextLong());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int count = in.nextInt();
            Worker[] workers = new Worker[count];
            Shed[] into = new Shed[count];
            Shed[][] from = new Shed[count][];
            int[] qty = new int[count];
            for (int c = 0; c < count; c++) {
                into[c] = sheds[in.nextInt()];
                from[c] = new Shed[in.nextInt()];
                for (int j = 0; j < from[c].length; j++) from[c][j] = sheds[in.nextInt()];
                qty[c] = in.nextInt();
                workers[c] = new Worker();
                workers[c].sheds = Arrays.copyOf(from[c], from[c].length + 1);
                workers[c].sheds[from[c].length] = into[c];
            }
            if (count == 1) {
                run(workers[0], into[0], from[0].clone(), qty[0]);
            } else {
                boolean apart = true;
                for (Shed a : workers[0].sheds) for (Shed b : workers[1].sheds) if (a == b) apart = false;
                Thread[] threads = new Thread[2];
                for (int c = 0; c < 2; c++) {
                    int me = c;
                    workers[c].partner = workers[1 - c];
                    workers[c].apart = apart;
                    threads[c] = new Thread(() -> {
                        try {
                            run(workers[me], into[me], from[me].clone(), qty[me]);
                        } catch (RuntimeException e) {
                            fail("FAILED " + e.getClass().getSimpleName());
                        }
                    });
                    threads[c].setDaemon(true);
                    workers[c].thread = threads[c];
                }
                threads[0].start();
                threads[1].start();
                for (Thread t : threads) {
                    t.join(1500);
                    if (t.isAlive()) fail("DEADLOCK");
                }
            }
            for (int c = 0; c < count; c++) out.append(c > 0 ? " " : "").append(into[c].sacks);
            out.append('\n');
        }
        System.out.print(out);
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
