import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long choose3(long k) {
        long a = k, b = k - 1, c = k - 2;
        if (a % 2 == 0) a /= 2; else b /= 2;
        if (a % 3 == 0) a /= 3; else if (b % 3 == 0) b /= 3; else c /= 3;
        return (a % MOD) * (b % MOD) % MOD * (c % MOD) % MOD;
    }

    // Return the number of peg triangles modulo 10^9 + 7.
    static long countRibbons(long n, long m) {
        int low = (int) Math.min(n, m);
        int[] phi = new int[low + 1];
        for (int i = 0; i <= low; i++) phi[i] = i;
        for (int p = 2; p <= low; p++)
            if (phi[p] == p)
                for (int j = p; j <= low; j += p) phi[j] -= phi[j] / p;
        long total = choose3((n + 1) * (m + 1));
        long straight = ((m + 1) * choose3(n + 1) + (n + 1) * choose3(m + 1)) % MOD;
        long slanted = 0;
        for (long d = 2; d <= low; d++) {
            long s = n / d, t = m / d;
            long a = s * (n + 1) - d * s * (s + 1) / 2;
            long b = t * (m + 1) - d * t * (t + 1) / 2;
            slanted = (slanted + phi[(int) d] * (a % MOD) % MOD * (b % MOD)) % MOD;  // viz: divisor
        }
        return ((total - straight - 2 * slanted) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong();
        System.out.println(countRibbons(n, m));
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
