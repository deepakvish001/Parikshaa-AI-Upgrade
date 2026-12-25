import java.io.*;
import java.util.*;

public class Main {
    // Fill sacks (length k) and return g, or return -1.
    static long splitLoad(long w, int k, long lo, long hi, long[] sacks) {
        long best = 0;
        for (long d = 1; d * d <= w; d++) {
            if (w % d != 0) continue;
            for (long g : new long[] {d, w / d}) {
                long low = (lo + g - 1) / g;
                if (g > best && low <= hi / g && k * low <= w / g && w / g <= k * (hi / g))
                    best = g;  // viz: better
            }
        }
        if (best == 0) return -1;
        long share = w / best / k, extra = w / best % k;
        for (int i = 0; i < k; i++) sacks[i] = best * (share + (i < extra ? 1 : 0));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong();
        int k = in.nextInt();
        long lo = in.nextLong(), hi = in.nextLong();
        long[] sacks = new long[k];
        long g = splitLoad(w, k, lo, hi, sacks);
        System.out.println(g);
        if (g != -1) {
            StringBuilder out = new StringBuilder();
            for (long x : sacks) out.append(x).append(' ');
            System.out.println(out);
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
