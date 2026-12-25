import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    // n songs, k groups, any d songs in a row differ. Return the number of plans modulo 1000000007.
    static long countPlans(long n, long k, long d) {
        if (k > n) return 0;
        if (n < d) return k == n ? 1 : 0;
        if (k < d) return 0;
        long size = n - d + 1;
        int groups = (int) (k - d + 1);
        long[] fact = new long[groups + 1];
        long[] inv = new long[groups + 1];
        fact[0] = 1;
        for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[groups] = power(fact[groups], MOD - 2);
        for (int i = groups; i >= 1; i--) inv[i - 1] = inv[i] * i % MOD;
        long total = 0;
        for (int i = 0; i <= groups; i++) {
            long term = inv[i] * inv[groups - i] % MOD * power(groups - i, size) % MOD;
            total = (i % 2 == 1 ? total - term + MOD : total + term) % MOD;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        long d = in.nextLong();
        System.out.println(countPlans(n, k, d));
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
