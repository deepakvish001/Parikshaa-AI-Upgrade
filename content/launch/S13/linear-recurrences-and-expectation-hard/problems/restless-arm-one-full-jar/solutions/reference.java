import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // beads[j] beads are in jar j. Return the expectation modulo MOD.
    static long expectedMoves(int[] width, int[] beads) {
        int m = width.length, n = 0;
        long total = 0;
        for (int w : width) total += w;
        for (int b : beads) n += b;
        long[] inverse = new long[n + 1];
        for (int x = 1; x <= n; x++) inverse[x] = power(x, MOD - 2);
        long shares = 0, value = MOD + 1 - m;
        for (int j = 0; j < m; j++) {
            long w = width[j], up = power(w, MOD - 2), step = 0;
            long full = 0, left = 0;  // time to all n beads, from empty and from now
            for (int a = 0; a < n; a++) {
                // step = time from a beads to a + 1 beads
                step = (n * total + a * (total - w) % MOD * step) % MOD * inverse[n - a] % MOD * up % MOD;
                full = (full + step) % MOD;
                if (a >= beads[j]) left = (left + step) % MOD;  // viz: bead
            }
            // shares proportional to 1 / full: at the end each empty jar counts the same
            long share = power(full, MOD - 2);
            shares = (shares + share) % MOD;
            value = (value + left * share) % MOD;
        }
        return value * power(shares, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        in.nextInt();
        int[] width = new int[m], beads = new int[m];
        for (int j = 0; j < m; j++) width[j] = in.nextInt();
        for (int j = 0; j < m; j++) beads[j] = in.nextInt();
        System.out.println(expectedMoves(width, beads));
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
