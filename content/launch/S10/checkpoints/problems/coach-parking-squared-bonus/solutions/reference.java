import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long expectedBonus(int n, int k, int[] a) {
        long hundred = power(100, MOD - 2);
        long[] chance = new long[101], inverse = new long[101];
        for (int x = 0; x <= 100; x++) {
            chance[x] = x * hundred % MOD;
            inverse[x] = power(chance[x], MOD - 2);
        }
        long[] f = new long[n + 1], g = new long[n + 1], before = new long[n + 1];
        long window = 1, answer = 0;
        int zeros = 0;
        for (int i = 1; i <= n; i++) {
            if (a[i - 1] > 0) window = window * chance[a[i - 1]] % MOD;
            else zeros++;
            if (i > k) {
                if (a[i - k - 1] > 0) window = window * inverse[a[i - k - 1]] % MOD;
                else zeros--;
            }
            if (i >= k && zeros == 0) {
                int j = i - k;
                long taken = j > 0 ? (1 - chance[a[j - 1]] + MOD) % MOD : 1;
                f[i] = window * ((f[j] + taken) % MOD) % MOD;  // viz: ends
                g[i] = window * ((g[j] + f[j] + (j > 0 ? taken * before[j - 1] % MOD : 0)) % MOD) % MOD;
            }
            before[i] = (before[i - 1] + f[i]) % MOD;
            answer = (answer + f[i] + 2 * g[i]) % MOD;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(expectedBonus(n, k, a));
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
