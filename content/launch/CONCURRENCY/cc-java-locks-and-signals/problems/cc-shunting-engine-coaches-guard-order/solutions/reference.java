import java.io.*;
import java.util.*;
import java.util.concurrent.locks.*;

class Shunting {
    private final int[] coaches;
    private final ReentrantLock lock = new ReentrantLock();
    private final Condition turnChanged = lock.newCondition();
    private int train = 0;
    private int next = 0;
    private int left = 0;

    Shunting(int[] coaches) {
        this.coaches = coaches;
    }

    void engine(Runnable place) throws InterruptedException {
        lock.lock();
        try {
            while (next != 0) turnChanged.await();
            place.run();
            left = coaches[train];
            next = left > 0 ? 1 : 2;
            turnChanged.signalAll();
        } finally {
            lock.unlock();
        }
    }

    void coach(Runnable place) throws InterruptedException {
        lock.lock();
        try {
            while (next != 1) turnChanged.await();
            place.run();
            left--;
            if (left == 0) next = 2;
            turnChanged.signalAll();
        } finally {
            lock.unlock();
        }
    }

    void guard(Runnable place) throws InterruptedException {
        lock.lock();
        try {
            while (next != 2) turnChanged.await();
            place.run();
            train++;
            next = 0;
            turnChanged.signalAll();
        } finally {
            lock.unlock();
        }
    }
}

public class Main {
    interface Step {
        void call() throws InterruptedException;
    }

    static final StringBuilder out = new StringBuilder();

    static synchronized void add(String s) {
        out.append(s);
    }

    static Thread worker(int times, Step step) {
        Thread th = new Thread(() -> {
            try {
                for (int i = 0; i < times; i++) step.call();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        th.setDaemon(true);
        return th;
    }

    static void settle(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 200_000_000L;
        int calm = 0;
        while (calm < 5 && System.nanoTime() < end) {
            Thread.State s = t.getState();
            if (s == Thread.State.TERMINATED) return;
            calm = s == Thread.State.RUNNABLE ? 0 : calm + 1;
            Thread.sleep(1);
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int t = in.nextInt();
        int[] c = new int[t];
        int total = 0;
        for (int i = 0; i < t; i++) {
            c[i] = in.nextInt();
            total += c[i];
        }
        Shunting yard = new Shunting(c.clone());
        int[] count = new int[3];
        Runnable engine = () -> add("E" + (++count[0]) + " ");
        Runnable coach = () -> add("C" + (++count[1]) + " ");
        Runnable van = () -> add("G" + (++count[2]) + "\n");
        Thread g = worker(t, () -> yard.guard(van));
        Thread k = worker(total, () -> yard.coach(coach));
        Thread e = worker(t, () -> yard.engine(engine));
        g.start();
        settle(g);
        k.start();
        settle(k);
        e.start();
        long end = System.currentTimeMillis() + 1500;
        boolean stuck = false;
        for (Thread th : new Thread[] {e, k, g}) {
            th.join(Math.max(1, end - System.currentTimeMillis()));
            if (th.isAlive()) stuck = true;
        }
        synchronized (Main.class) {
            System.out.print(out);
        }
        if (stuck) System.out.println("\nSTUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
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
