import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long lo = Long.MAX_VALUE, hi = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            lo = Math.min(lo, a[i]);
            hi = Math.max(hi, a[i]);
        }
        if (n == 1 || lo == hi) {
            System.out.println(0);
            return;
        }
        // n buckets: value v goes to bucket (v - lo) * (n - 1) / (hi - lo); lo is in bucket 0, hi in bucket n - 1.
        // (v - lo) * (n - 1) reaches about 2 * 10^14, so it is computed in long.
        int[] cnt = new int[n];
        long[] bmin = new long[n], bmax = new long[n];
        for (long v : a) {
            int b = (int) ((v - lo) * (n - 1) / (hi - lo));
            if (cnt[b] == 0) {
                bmin[b] = v;
                bmax[b] = v;
            } else {
                bmin[b] = Math.min(bmin[b], v);
                bmax[b] = Math.max(bmax[b], v);
            }
            cnt[b]++;   // viz: put
        }
        long best = 0;
        long prev = bmax[0];   // bucket 0 is never empty: it holds lo
        for (int b = 1; b < n; b++) {
            if (cnt[b] == 0) continue;   // an empty bucket: the gap simply runs over it
            long gap = bmin[b] - prev;
            best = Math.max(best, gap);   // viz: gap
            prev = bmax[b];
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
