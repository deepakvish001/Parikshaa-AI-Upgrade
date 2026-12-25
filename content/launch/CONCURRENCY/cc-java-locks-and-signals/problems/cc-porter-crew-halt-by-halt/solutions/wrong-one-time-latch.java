import java.io.*;
import java.util.*;
import java.util.concurrent.*;

interface Note {
    void write(int halt, long total, int busiest);
}

class PorterCrew {
    private final int[] loaded;
    private final CountDownLatch halt;
    private final Note note;
    private int round = 0;
    private int arrived = 0;

    PorterCrew(int porters, Note note) {
        loaded = new int[porters];
        this.note = note;
        halt = new CountDownLatch(porters);
    }

    void load(int porter, int bags) throws Exception {
        synchronized (this) {
            loaded[porter - 1] = bags;
            if (++arrived == loaded.length) {
                arrived = 0;
                long total = 0;
                int best = 0;
                for (int i = 0; i < loaded.length; i++) {
                    total += loaded[i];
                    if (loaded[i] > loaded[best]) best = i;
                }
                note.write(++round, total, best + 1);
            }
        }
        halt.countDown();
        halt.await();
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void settle(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 100_000_000L;
        int calm = 0;
        while (calm < 4 && System.nanoTime() < end) {
            Thread.State s = t.getState();
            if (s == Thread.State.TERMINATED) return;
            calm = s == Thread.State.RUNNABLE ? 0 : calm + 1;
            Thread.sleep(1);
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int p = in.nextInt(), h = in.nextInt();
        int[][] bags = new int[h][p];
        for (int[] row : bags)
            for (int i = 0; i < p; i++) row[i] = in.nextInt();
        PorterCrew crew = new PorterCrew(p, (halt, total, busiest) -> {
            synchronized (out) {
                out.append("halt ").append(halt).append(": total ").append(total).append(", busiest porter ").append(busiest).append('\n');
            }
        });
        int[] entered = new int[p];
        Object board = new Object();
        Thread[] porters = new Thread[p];
        for (int i = 0; i < p; i++) {
            int me = i;
            porters[i] = new Thread(() -> {
                try {
                    for (int r = 1; r <= h; r++) {
                        if (me == p - 1 - (r - 1) % p) {
                            for (int j = 0; j < p; j++) {
                                if (j == me) continue;
                                long end = System.currentTimeMillis() + 200;
                                while (System.currentTimeMillis() < end) {
                                    synchronized (board) {
                                        if (entered[j] >= r) break;
                                    }
                                    Thread.sleep(1);
                                }
                                settle(porters[j]);
                            }
                        }
                        synchronized (board) {
                            entered[me] = r;
                        }
                        crew.load(me + 1, bags[r - 1][me]);
                    }
                } catch (Exception e) {
                    Thread.currentThread().interrupt();
                }
            });
            porters[i].setDaemon(true);
        }
        for (Thread t : porters) t.start();
        long end = System.currentTimeMillis() + 2500;
        boolean stuck = false;
        for (Thread t : porters) {
            t.join(Math.max(1, end - System.currentTimeMillis()));
            if (t.isAlive()) stuck = true;
        }
        synchronized (out) {
            System.out.print(out);
        }
        if (stuck) System.out.println("STUCK");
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
