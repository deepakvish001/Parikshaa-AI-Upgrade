import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        return result;
    }

    static long choose(long[] fact, long[] inverse, int a, int b) {
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
    }

    static long countPlacements(int n, int m, int r) {
        long[] fact = new long[n + 1];
        long[] inverse = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) {
            fact[i] = fact[i - 1] * i % MOD;  // viz: fact
        }
        inverse[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        int old = m - r;
        long total = 0;
        for (int j = 0; j <= old; j++) {
            long ways = choose(fact, inverse, old, j) * fact[n - r - j] % MOD;
            total = (total + (j % 2 == 0 ? ways : MOD - ways)) % MOD;  // viz: term
        }
        return total * choose(fact, inverse, m, r) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int r = in.nextInt();
        System.out.println(countPlacements(n, m, r));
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
