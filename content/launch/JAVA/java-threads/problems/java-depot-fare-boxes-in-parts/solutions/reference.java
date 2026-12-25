import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

class Meter {
    private final int[] box;
    private final AtomicIntegerArray times;
    private final Set<Thread> readers = ConcurrentHashMap.newKeySet();
    private final Thread boss = Thread.currentThread();

    Meter(int[] box) {
        this.box = box;
        this.times = new AtomicIntegerArray(box.length);
    }

    int read(int i) {
        Thread me = Thread.currentThread();
        if (me == boss) throw new IllegalStateException("main thread read a box");
        if (times.incrementAndGet(i) > 1) throw new IllegalStateException("box read twice");
        if (readers.add(me)) {
            try {
                Thread.sleep(150);
            } catch (InterruptedException e) {
                throw new IllegalStateException(e);
            }
        }
        return box[i];
    }

    int readers() { return readers.size(); }
}

public class Main {
    static long[] countBoxes(Meter meter, int n, int k) throws InterruptedException {
        long[] sum = new long[k];
        Thread[] clerk = new Thread[k];
        int at = 0;
        for (int b = 0; b < k; b++) {
            int from = at, to = at + n / k + (b < n % k ? 1 : 0), slot = b;
            at = to;
            clerk[b] = new Thread(() -> {
                long s = 0;
                for (int i = from; i < to; i++) s += meter.read(i);
                sum[slot] = s;
            });
            clerk[b].start();
        }
        for (Thread t : clerk) t.join();
        long total = 0;
        int best = 0;
        for (int b = 0; b < k; b++) {
            total += sum[b];
            if (sum[b] > sum[best]) best = b;
        }
        return new long[] {total, best + 1, sum[best]};
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] box = new int[n];
        for (int i = 0; i < n; i++) box[i] = in.nextInt();
        Meter meter = new Meter(box);
        long[] r = countBoxes(meter, n, k);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
        System.out.println(meter.readers());
        System.out.flush();
        System.exit(0);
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
