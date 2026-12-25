import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353;

    static long power(long a, long e) {
        long r = 1;
        while (e > 0) {
            if (e % 2 == 1) r = r * a % P;
            a = a * a % P;
            e /= 2;
        }
        return r;
    }

    static void transform(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) {
                long t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
        for (int len = 2; len <= n; len <<= 1) {
            long step = power(3, (P - 1) / len);
            if (back) step = power(step, P - 2);
            long[] w = new long[len / 2];
            w[0] = 1;
            for (int k = 1; k < len / 2; k++) w[k] = w[k - 1] * step % P;
            for (int i = 0; i < n; i += len)
                for (int k = 0; k < len / 2; k++) {
                    long u = a[i + k], v = a[i + k + len / 2] * w[k] % P;
                    a[i + k] = (u + v) % P;
                    a[i + k + len / 2] = (u - v + P) % P;
                }
        }
        if (back) {
            long inv = power(n, P - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * inv % P;
        }
    }

    static long[] multiply(long[] a, long[] b) {
        int size = a.length + b.length - 1, n = 1;
        while (n < size) n <<= 1;
        long[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        transform(x, false);
        transform(y, false);
        for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % P;
        transform(x, true);
        return Arrays.copyOf(x, size);
    }

    static int gcdOf(int a, int b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long[] tentCounts(int n, int d) {
        long[] fact = new long[2 * n + 1], inv = new long[2 * n + 1];
        fact[0] = 1;
        for (int i = 1; i <= 2 * n; i++) fact[i] = fact[i - 1] * i % P;
        inv[2 * n] = power(fact[2 * n], P - 2);
        for (int i = 2 * n; i > 0; i--) inv[i - 1] = inv[i] * i % P;
        int g = gcdOf(n, d), length = n / g, lines = 2 * length;
        long[] base = new long[length + 1], picks = {1};
        for (int k = 0; k <= length; k++) base[k] = lines * fact[lines - k - 1] % P * inv[k] % P * inv[lines - 2 * k] % P;
        for (int e = g; e > 0;) {
            if (e % 2 == 1) picks = multiply(picks, base);
            e /= 2;
            if (e > 0) base = multiply(base, base);
        }
        long[] top = new long[n + 1], signs = new long[n + 1], answer = new long[n + 1];
        for (int k = 0; k <= n; k++) top[n - k] = picks[k] * fact[n - k] % P * fact[k] % P;
        for (int j = 0; j <= n; j++) signs[j] = j % 2 == 0 ? inv[j] : (P - inv[j]) % P;
        long[] mixed = multiply(top, signs);
        for (int m = 0; m <= n; m++) answer[m] = mixed[n - m] * inv[m] % P;  // viz: count
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long[] answer = tentCounts(n, d);
        StringBuilder out = new StringBuilder();
        for (int m = 0; m <= n; m++) out.append(answer[m]).append(m < n ? " " : "\n");
        System.out.print(out);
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
