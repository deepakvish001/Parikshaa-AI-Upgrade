import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the largest free run over all choices, modulo 1000000007.
    static long gapTotal(int n, int k) {
        long mod = 1000000007;
        long[] fact = new long[n + 2], inv = new long[n + 2];
        fact[0] = 1;
        for (int i = 1; i <= n + 1; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n + 1], result = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * base % mod;
            base = base * base % mod;
        }
        inv[n + 1] = result;
        for (int i = n + 1; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        int spare = n - k;
        long every = fact[n] * inv[k] % mod * inv[spare] % mod;
        long total = 0;
        for (int limit = 0; limit < spare; limit++) {
            long fit = 0;
            for (int j = 0; j <= k + 1; j++) {
                long rest = spare - (long) j * (limit + 1);
                if (rest < 0) break;
                long term = fact[k + 1] * inv[j] % mod * inv[k + 1 - j] % mod * fact[(int) rest + k] % mod * inv[(int) rest] % mod * inv[k] % mod;
                fit = (fit + ((j & 1) == 1 ? mod - term : term)) % mod;  // viz: term
            }
            total = (total + every - fit + mod) % mod;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        System.out.println(gapTotal(n, k));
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
