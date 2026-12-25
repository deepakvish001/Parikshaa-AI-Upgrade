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

    static int[] around(int[] a, int[] b) {
        int size = a.length;
        int[] full = Arrays.copyOf(multiply(a, b), 2 * size);
        int[] out = new int[size];
        for (int i = 0; i < size; i++) out[i] = (full[i] + full[i + size]) % MOD;
        return out;
    }

    // Return the probability (mod MOD) of every position 1..m after k turns.
    static int[] needleOdds(int m, int s, int k, int[] jumps) {
        int size = 2 * (m - 1);
        int share = (int) power(2 * jumps.length, MOD - 2);
        int[] step = new int[size], result = new int[size];
        for (int d : jumps) {
            step[d] = (step[d] + share) % MOD;
            step[size - d] = (step[size - d] + share) % MOD;
        }
        result[0] = 1;
        while (k > 0) {
            if ((k & 1) == 1) result = around(result, step);
            k >>= 1;  // viz: bit
            if (k > 0) step = around(step, step);
        }
        int start = s - 1;
        int[] odds = new int[m];
        for (int x = 0; x < m; x++) {
            long value = result[(x - start + size) % size];
            if (x > 0 && x < m - 1) value += result[((-x - start) % size + size) % size];
            odds[x] = (int) (value % MOD);
        }
        return odds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), s = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        int[] jumps = new int[t];
        for (int i = 0; i < t; i++) jumps[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : needleOdds(m, s, k, jumps)) text.append(x).append(' ');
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
