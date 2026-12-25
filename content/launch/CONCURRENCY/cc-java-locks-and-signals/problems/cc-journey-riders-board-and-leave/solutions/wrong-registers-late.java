import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

class Journey {
    private volatile int aboard;
    private final ThreadLocal<Boolean> joined = new ThreadLocal<>();

    private void join() {
        if (joined.get() == null) {
            joined.set(true);
            train.register();
        }
    }
    private final Phaser train = new Phaser(1) {
        @Override
        protected boolean onAdvance(int phase, int parties) {
            aboard = parties - 1;
            return false;
        }
    };

    void board() {
    }

    void finishStation() throws InterruptedException {
        join();
        train.arriveAndAwaitAdvance();
    }

    void getOff() {
        join();
        train.arriveAndDeregister();
    }

    int leaveStation() throws InterruptedException {
        train.arriveAndAwaitAdvance();
        return aboard;
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();
    static final Object log = new Object();
    static int guardAt = 0, guardLeft = 0;

    static boolean resting(Thread t) {
        return t.getState() != Thread.State.RUNNABLE;
    }

    static void stuck() {
        System.out.print(out);
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int s = in.nextInt(), r = in.nextInt();
        int[][] riders = new int[r][3];
        for (int[] x : riders)
            for (int i = 0; i < 3; i++) x[i] = in.nextInt();
        Arrays.sort(riders, (x, y) -> Integer.compare(x[0], y[0]));
        Thread worker = new Thread(() -> {
            try {
                run(s, r, riders);
            } catch (Exception e) {
                Thread.currentThread().interrupt();
            }
        });
        worker.setDaemon(true);
        worker.start();
        worker.join(2500);
        if (worker.isAlive()) stuck();
        System.out.print(out);
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void run(int s, int r, int[][] riders) throws Exception {
        Journey journey = new Journey();
        Thread guard = Thread.currentThread();
        AtomicLong[] work = new AtomicLong[s + 1];
        for (int i = 0; i <= s; i++) work[i] = new AtomicLong();
        Thread[] threads = new Thread[r];
        int[] entered = new int[r];
        int next = 0;
        for (int station = 1; station <= s; station++) {
            while (next < r && riders[next][0] == station) {
                int me = next++;
                int b = riders[me][0], d = riders[me][1], v = riders[me][2];
                journey.board();
                threads[me] = new Thread(() -> {
                    try {
                        for (int x = b; x <= d; x++) {
                            if (isSlow(me, x, riders)) waitForOthers(me, x, riders, threads, entered, guard);
                            work[x].addAndGet(v);
                            synchronized (log) {
                                entered[me] = x;
                            }
                            if (x < d) journey.finishStation();
                            else journey.getOff();
                        }
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                });
                threads[me].setDaemon(true);
            }
            for (int i = 0; i < next; i++)
                if (riders[i][0] == station) threads[i].start();
            synchronized (log) {
                guardAt = station;
            }
            int aboard = journey.leaveStation();
            synchronized (out) {
                out.append("station ").append(station).append(": work ").append(work[station].get()).append(", aboard ").append(aboard).append('\n');
            }
            synchronized (log) {
                guardLeft = station;
            }
        }
        for (Thread t : threads)
            if (t != null) t.join();
    }

    // The newest rider on board at station x is the slow one there.
    static boolean isSlow(int me, int x, int[][] riders) {
        for (int i = me + 1; i < riders.length; i++)
            if (riders[i][0] <= x && x <= riders[i][1]) return false;
        return true;
    }

    // Holds the slow rider until the others have finished station x and the guard is waiting (or has gone on).
    static void waitForOthers(int me, int x, int[][] riders, Thread[] threads, int[] entered, Thread guard) throws InterruptedException {
        long end = System.currentTimeMillis() + 200;
        int calm = 0;
        while (calm < 4 && System.currentTimeMillis() < end) {
            boolean quiet;
            synchronized (log) {
                quiet = guardLeft >= x || (guardAt >= x && resting(guard));
                for (int i = 0; i < riders.length && quiet; i++) {
                    if (i == me || riders[i][0] > x || x > riders[i][1]) continue;
                    quiet = entered[i] >= x && resting(threads[i]);
                }
            }
            calm = quiet ? calm + 1 : 0;
            Thread.sleep(1);
        }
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
