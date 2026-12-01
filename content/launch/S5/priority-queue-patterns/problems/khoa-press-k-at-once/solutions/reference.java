import java.io.*;
import java.util.*;

public class Main {
    static long minPressCost(long[] w, int k) {
        int n = w.length;
        PriorityQueue<Long> heap = new PriorityQueue<>();
        for (long x : w) heap.add(x);
        // Every press removes k - 1 lumps. Pad with empty lumps (weight 0) until the count minus 1
        // is a multiple of k - 1, so that every press can take exactly k lumps.
        int r = (n - 1) % (k - 1);
        if (r != 0) {
            for (int p = 0; p < k - 1 - r; p++) {
                heap.add(0L);  // viz: pad
            }
        }
        long total = 0;
        while (heap.size() > 1) {
            // Press the k lightest lumps together.
            long press = 0;
            for (int t = 0; t < k; t++) {
                long got = heap.poll();
                press += got;  // viz: take
            }
            total += press;  // viz: press
            heap.add(press);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(minPressCost(w, k));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
