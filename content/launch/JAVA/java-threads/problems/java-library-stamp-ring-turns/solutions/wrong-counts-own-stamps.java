import java.io.*;
import java.util.*;

class StampRing {
    private final int[] left;
    private final int r;
    private int turn;
    private int step = 1;
    private int made;

    StampRing(int[] quota, int r) {
        this.left = quota.clone();
        this.r = r;
        while (turn < left.length - 1 && left[turn] == 0) turn++;
    }

    synchronized boolean stamp(int id, Runnable press) throws InterruptedException {
        if (left[id] == 0) return false;
        while (turn != id) wait();
        press.run();
        left[id]--;
        made++;
        if (r > 0 && left[id] % r == 0) step = -step;
        int k = left.length;
        for (int s = 1; s <= k; s++) {
            int next = Math.floorMod(id + step * s, k);
            if (left[next] > 0) {
                turn = next;
                break;
            }
        }
        notifyAll();
        return true;
    }
}

public class Main {
    static volatile int stamps;

    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static void settle(Thread t) throws InterruptedException {
        long end = System.nanoTime() + 1_000_000_000L;
        int calm = 0;
        while (calm < 3 && t.isAlive() && System.nanoTime() < end) {
            Thread.sleep(1);
            calm = t.getState() == Thread.State.RUNNABLE ? 0 : calm + 1;
        }
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int k = in.nextInt(), r = in.nextInt();
        int[] quota = new int[k];
        for (int i = 0; i < k; i++) quota[i] = in.nextInt();
        StampRing ring = new StampRing(quota.clone(), r);
        StringBuilder log = new StringBuilder();
        Thread[] helpers = new Thread[k];
        for (int i = k - 1; i >= 0; i--) {
            int id = i;
            Runnable press = () -> {
                log.append(id + 1).append(' ');
                stamps++;
            };
            helpers[i] = new Thread(() -> {
                try {
                    while (ring.stamp(id, press)) { }
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
            helpers[i].setDaemon(true);
            helpers[i].start();
            settle(helpers[i]);
        }
        int last = -1;
        long since = System.nanoTime();
        for (Thread t : helpers) {
            while (t.isAlive()) {
                t.join(20);
                if (stamps != last) {
                    last = stamps;
                    since = System.nanoTime();
                } else if (t.isAlive() && System.nanoTime() - since > 900_000_000L) {
                    stuck();
                }
            }
        }
        System.out.println(log.toString().trim());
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
