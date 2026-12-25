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

    static long countJingles(long n, long k, long p, long q) {
        int s = (int) (p + q);
        long[] inverse = new long[s + 2];
        inverse[1] = 1;
        for (int i = 2; i <= s + 1; i++) inverse[i] = (MOD - MOD / i) * inverse[(int) (MOD % i)] % MOD;
        long before = 0, coef = 1, total = 0;
        for (int j = 0; j <= s; j++) {
            long base = ((k - 2 * j) % MOD + MOD) % MOD;
            total = (total + coef * power(base, n)) % MOD;  // viz: term
            long after = ((p - q) * coef - (s - j + 1) * before) % MOD;
            after = (after + MOD) % MOD * inverse[j + 1] % MOD;
            before = coef;
            coef = after;  // viz: next
        }
        return total * power((MOD + 1) / 2, s) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        long p = in.nextLong();
        long q = in.nextLong();
        System.out.println(countJingles(n, k, p, q));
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
