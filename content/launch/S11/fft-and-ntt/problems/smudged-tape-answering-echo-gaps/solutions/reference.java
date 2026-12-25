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

    // tape is made of '.', '-' and '?'. Return every possible gap in increasing order.
    static List<Integer> echoGaps(String tape) {
        int n = tape.length();
        int[] dot = new int[n], dash = new int[n], backDot = new int[n], backDash = new int[n];
        for (int i = 0; i < n; i++) {
            dot[i] = backDot[n - 1 - i] = tape.charAt(i) == '.' ? 1 : 0;
            dash[i] = backDash[n - 1 - i] = tape.charAt(i) == '-' ? 1 : 0;
        }
        int[] dotDot = multiply(dot, backDot), dashDash = multiply(dash, backDash);
        int[] dotDash = multiply(dot, backDash), dashDot = multiply(dash, backDot);
        List<Integer> out = new ArrayList<>();
        for (int p = 1; p <= n; p++) {
            boolean good = true, odd = true;  // viz: gap
            for (int d = p; d < n && good; d += p, odd = !odd) {
                int at = n - 1 + d;
                int pairs = odd ? dotDot[at] + dashDash[at] : dotDash[at] + dashDot[at];
                if (pairs != 0) good = false;
            }
            if (good) out.add(p);
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<Integer> out = echoGaps(in.next());
        System.out.println(out.size());
        StringBuilder text = new StringBuilder();
        for (int x : out) text.append(x).append(' ');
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
