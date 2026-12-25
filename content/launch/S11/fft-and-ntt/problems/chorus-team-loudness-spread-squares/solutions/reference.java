import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(int[] a, boolean inverse) {
        int n = a.length;
        int[] w = new int[n];
        for (int h = 1; h < n; h *= 2) {
            long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
            if (inverse) step = power(step, MOD - 2);
            for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = (int) cur;
        }
        for (int k = 1; k < n; k *= 2) {
            int h = inverse ? k : n / (2 * k);
            for (int s = 0; s < n; s += 2 * h)
                for (int j = 0; j < h; j++) {
                    int u = a[s + j], v = a[s + j + h];
                    if (inverse) v = (int) ((long) v * w[h + j] % MOD);
                    int sum = u + v >= MOD ? u + v - MOD : u + v;
                    int dif = u - v < 0 ? u - v + MOD : u - v;
                    a[s + j] = sum;
                    a[s + j + h] = inverse ? dif : (int) ((long) dif * w[h + j] % MOD);
                }
        }
    }

    static int[] multiply(int[] a, int[] b) {
        int size = a.length + b.length - 1, n = 1;
        while (n < size) n *= 2;
        int[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        long scale = power(n, MOD - 2);
        for (int i = 0; i < n; i++) x[i] = (int) ((long) x[i] * y[i] % MOD * scale % MOD);
        ntt(x, true);
        return Arrays.copyOf(x, size);
    }

    // Return for k = 1..n the sum of (max - min)^2 over all k singers, modulo MOD.
    static int[] spreadTotals(int[] a) {
        int n = a.length;
        int[] v = a.clone();
        Arrays.sort(v);
        int[] rev = new int[n];
        for (int i = 0; i < n; i++) v[i] %= MOD;
        for (int i = 0; i < n; i++) rev[i] = v[n - 1 - i];
        int[] cross = multiply(v, rev);
        long[] squares = new long[n + 1], fact = new long[n + 1], inv = new long[n + 1];
        for (int i = 0; i < n; i++) squares[i + 1] = (squares[i] + (long) v[i] * v[i]) % MOD;
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] weighted = new int[n], back = new int[n];
        for (int d = 1; d < n; d++) {
            long pairs = (squares[n] - squares[d] + squares[n - d] - 2L * cross[n - 1 + d]) % MOD;
            weighted[d] = (int) ((pairs + MOD) % MOD * fact[d - 1] % MOD);  // viz: distance
        }
        for (int i = 0; i < n; i++) back[i] = (int) inv[n - 1 - i];
        int[] joined = multiply(weighted, back), out = new int[n];
        for (int k = 2; k <= n; k++) out[k - 1] = (int) (joined[k - 1 + n - 1] * inv[k - 2] % MOD);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : spreadTotals(a)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
