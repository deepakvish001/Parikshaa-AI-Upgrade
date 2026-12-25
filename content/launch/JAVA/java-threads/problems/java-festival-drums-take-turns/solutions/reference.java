import java.io.*;
import java.util.*;

class DrumTurns {
    private final int[] size;
    private final int[] left;
    private int turn;
    private int used;

    DrumTurns(int a, int b, int x, int y) {
        size = new int[] {a, b};
        left = new int[] {x, y};
        turn = x == 0 ? 1 : 0;
    }

    synchronized void beat(int side, Runnable hit) throws InterruptedException {
        while (turn != side) wait();
        hit.run();
        left[side]--;
        used++;
        if ((used == size[side] || left[side] == 0) && left[1 - side] > 0) {
            turn = 1 - side;
            used = 0;
        }
        notifyAll();
    }
}

public class Main {
    static volatile int beats;

    static void settle(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 1_000_000_000L;
        int calm = 0;
        while (calm < 3 && t.isAlive() && System.nanoTime() < end) {
            Thread.sleep(1);
            calm = t.getState() == Thread.State.RUNNABLE ? 0 : calm + 1;
        }
    }

    static void watch(Thread t) throws InterruptedException {
        int last = -1;
        long since = System.nanoTime();
        while (t.isAlive()) {
            t.join(20);
            if (beats != last) {
                last = beats;
                since = System.nanoTime();
            } else if (t.isAlive() && System.nanoTime() - since > 900_000_000L) {
                System.out.println("STUCK");
                System.out.flush();
                Runtime.getRuntime().halt(0);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), x = in.nextInt(), y = in.nextInt();
            DrumTurns drums = new DrumTurns(a, b, x, y);
            StringBuilder log = new StringBuilder();
            Thread[] players = new Thread[2];
            for (int s = 0; s < 2; s++) {
                int side = s, count = s == 0 ? x : y;
                Runnable hit = () -> {
                    log.append(side == 0 ? 'D' : 'T');
                    beats++;
                };
                players[s] = new Thread(() -> {
                    try {
                        for (int i = 0; i < count; i++) drums.beat(side, hit);
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    }
                });
                players[s].setDaemon(true);
            }
            players[1].start();
            settle(players[1]);
            players[0].start();
            watch(players[0]);
            watch(players[1]);
            System.out.println(log);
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
