import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long x, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, x = x * x % MOD)
            if ((e & 1) == 1) r = r * x % MOD;
        return r;
    }

    static int countPlans(int n, int k, int a, int b) {
        long spare = n - (long) k * (a + 1);
        if (spare < 0) return 0;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) {
            fact[i] = fact[i - 1] * i % MOD;  // viz: fact
        }
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long step = b - a + 1, ways = 0;
        for (long j = 0; j <= Math.min((long) k, spare / step); j++) {
            int top = (int) (spare - j * step + k - 1);
            long term = fact[k] * inv[(int) j] % MOD * inv[k - (int) j] % MOD * fact[top] % MOD * inv[k - 1] % MOD * inv[top - k + 1] % MOD;
            ways = (ways + (j % 2 == 1 ? MOD - term : term)) % MOD;  // viz: term
        }
        return (int) (ways * n % MOD * power(k, MOD - 2) % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(countPlans(n, k, a, b));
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
