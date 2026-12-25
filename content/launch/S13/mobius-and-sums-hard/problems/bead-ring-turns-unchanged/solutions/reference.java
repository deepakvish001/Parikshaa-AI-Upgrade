import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007;

    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD) {
            if ((e & 1) == 1) r = r * b % MOD;
        }
        return r;
    }

    // k + k^2 + ... + k^x
    static long powers(long k, long x, long back) {
        if (k == 1) return x % MOD;
        return (power(k, x + 1) - k + MOD) % MOD * back % MOD;
    }

    // Return the sum of quiet turns over all patterns of length 1..n, modulo MOD.
    static long quietTurns(long n, long k) {
        k %= MOD;
        long back = power(k - 1 + MOD, MOD - 2);
        int size = (int) Math.min(n, (long) Math.pow(n, 2.0 / 3) + 1);
        int[] phi = new int[size + 1];
        for (int i = 0; i <= size; i++) phi[i] = i;
        for (int p = 2; p <= size; p++) {
            if (phi[p] != p) continue;
            for (int j = p; j <= size; j += p) phi[j] -= phi[j] / p;
        }
        long[] small = new long[size + 1];
        for (int i = 1; i <= size; i++) small[i] = small[i - 1] + phi[i];
        int far = (int) (n / size);
        long[] big = new long[far + 1];  // big[j] = phi(1) + ... + phi(n / j)
        for (int j = far; j >= 1; j--) {
            long x = n / j;
            int s = (int) Math.sqrt((double) x);
            while ((long) s * s > x) s--;
            while ((long) (s + 1) * (s + 1) <= x) s++;
            long value = x * (x + 1) / 2 + s * small[s];
            for (int v = 1; v <= s; v++) value -= phi[v] * (x / v);
            for (int i = 2; i <= s; i++) {
                value -= (long) j * i <= far ? big[j * i] : small[(int) (x / i)];
            }
            big[j] = value;
        }
        long total = 0, before = 0;
        for (long left = 1; left <= n; ) {
            long v = n / left, right = n / v;
            long upto = right <= size ? small[(int) right] : big[(int) v];
            total = (total + (upto - before) % MOD * powers(k, v, back)) % MOD;  // viz: block
            before = upto;
            left = right + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        System.out.println(quietTurns(n, k));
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
