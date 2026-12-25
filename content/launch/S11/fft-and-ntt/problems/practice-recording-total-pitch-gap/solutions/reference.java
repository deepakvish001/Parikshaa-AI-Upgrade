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

    // pitches are 1..10. Return the gap of every start, in order.
    static long[] pitchGaps(int[] recording, int[] phrase) {
        int n = recording.length, m = phrase.length;
        long[] both = new long[n - m + 1], out = new long[n - m + 1];
        for (int level = 1; level <= 10; level++) {
            int[] a = new int[n], b = new int[m];
            for (int i = 0; i < n; i++) a[i] = recording[i] >= level ? 1 : 0;
            for (int i = 0; i < m; i++) b[i] = phrase[m - 1 - i] >= level ? 1 : 0;
            int[] product = multiply(a, b);
            for (int s = 0; s <= n - m; s++) both[s] += product[m - 1 + s];
        }
        long total = 0, window = 0;
        for (int i = 0; i < m; i++) {
            total += phrase[i];
            window += recording[i];
        }
        for (int s = 0; s <= n - m; s++) {
            out[s] = window + total - 2 * both[s];  // viz: gap
            if (s + m < n) window += recording[s + m] - recording[s];
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] recording = new int[n], phrase = new int[m];
        for (int i = 0; i < n; i++) recording[i] = in.nextInt();
        for (int i = 0; i < m; i++) phrase[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long x : pitchGaps(recording, phrase)) text.append(x).append(' ');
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
