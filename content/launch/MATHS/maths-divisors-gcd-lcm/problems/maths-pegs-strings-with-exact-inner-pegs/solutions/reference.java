import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long countStrings(long w, long h, long k) {
        long g = k + 1;
        long total = 0;
        if (g <= w) total = (total + (h + 1) * (w + 1 - g)) % MOD;
        if (g <= h) total = (total + (w + 1) * (h + 1 - g)) % MOD;
        int limit = (int) (Math.min(w, h) / g);
        int[] mu = new int[limit + 1];
        java.util.Arrays.fill(mu, 1);
        boolean[] composite = new boolean[limit + 1];
        for (int p = 2; p <= limit; p++) {
            if (composite[p]) continue;
            for (int v = p; v <= limit; v += p) {
                if (v > p) composite[v] = true;
                mu[v] = -mu[v];
            }
            for (long v = (long) p * p; v <= limit; v += (long) p * p) mu[(int) v] = 0;
        }
        for (int d = 1; d <= limit; d++) {
            long step = g * d;
            long cw = w / step, ch = h / step;
            long across = (cw * (w + 1) - step * cw * (cw + 1) / 2) % MOD;
            long up = (ch * (h + 1) - step * ch * (ch + 1) / 2) % MOD;
            total = (total + 2 * mu[d] * (across * up % MOD) + 2 * MOD) % MOD;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong();
        long h = in.nextLong();
        long k = in.nextLong();
        System.out.println(countStrings(w, h, k));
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
