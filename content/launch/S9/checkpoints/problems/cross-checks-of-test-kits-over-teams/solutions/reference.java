import java.io.*;
import java.util.*;

public class Main {
    static long totalChecks(int n, int k) {
        final long mod = 1000000007L;
        long[] fact = new long[n + 1], inv = new long[n + 1], pick = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], e = mod - 2, result = 1;
        while (e > 0) {
            if ((e & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[n] = result;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        for (int m = k; m <= n; m++) pick[m] = fact[m] * inv[k] % mod * inv[m - k] % mod;
        boolean[] composite = new boolean[n + 1];
        int[] primes = new int[n + 1];
        int count = 0;
        for (int i = 2; i <= n; i++) {
            if (composite[i]) continue;
            primes[count++] = i;
            for (long j = (long) i * i; j <= n; j += i) composite[(int) j] = true;
        }
        long every = pick[n], total = 0;
        for (int i = 0; i < count; i++) {
            int a = n / primes[i];
            total = (total + every - pick[n - a] + mod) % mod;  // viz: one
            long both = 0;
            for (int j = i + 1; j < count; j++) {
                int q = primes[j], b = n / q;
                both = (both + every - pick[n - a] - pick[n - b] + pick[n - a - b + a / q] + 2 * mod) % mod;  // viz: two
            }
            total = (total + 2 * both) % mod;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        System.out.println(totalChecks(n, k));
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
