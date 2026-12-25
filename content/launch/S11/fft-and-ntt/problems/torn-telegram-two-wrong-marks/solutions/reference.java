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

    // Return {start, k, slip places...} for every start with k <= 2 slips.
    static List<int[]> nearMatches(String tape, String word) {
        int n = tape.length(), m = word.length();
        int[] tapeDot = new int[n], tapeDash = new int[n];
        for (int i = 0; i < n; i++) {
            tapeDot[i] = tape.charAt(i) == '.' ? 1 : 0;
            tapeDash[i] = tape.charAt(i) == '-' ? 1 : 0;
        }
        long[][] sums = new long[3][n - m + 1];
        for (int e = 0; e < 3; e++) {
            int[] onDot = new int[m], onDash = new int[m];
            for (int i = 0; i < m; i++) {
                long j = m - 1 - i, weight = e == 0 ? 1 : e == 1 ? j : j * j % MOD;
                if (word.charAt((int) j) == '-') onDot[i] = (int) weight;
                if (word.charAt((int) j) == '.') onDash[i] = (int) weight;
            }
            int[] first = multiply(tapeDot, onDot), second = multiply(tapeDash, onDash);
            for (int s = 0; s <= n - m; s++) sums[e][s] = ((long) first[m - 1 + s] + second[m - 1 + s]) % MOD;
        }
        List<int[]> out = new ArrayList<>();
        for (int s = 0; s <= n - m; s++) {
            int k = (int) Math.min(sums[0][s], 3);  // viz: start
            if (k == 0) out.add(new int[] {s + 1, 0});
            if (k == 1) out.add(new int[] {s + 1, 1, (int) sums[1][s] + 1});
            if (k == 2) {
                long total = sums[1][s];
                long squared = (2 * sums[2][s] - total * total) % MOD;
                squared = (squared + MOD) % MOD;
                long gap = Math.round(Math.sqrt((double) squared));
                out.add(new int[] {s + 1, 2, (int) ((total - gap) / 2) + 1, (int) ((total + gap) / 2) + 1});
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String tape = in.next(), word = in.next();
        List<int[]> out = nearMatches(tape, word);
        StringBuilder text = new StringBuilder();
        text.append(out.size()).append('\n');
        for (int[] row : out) {
            for (int i = 0; i < row.length; i++) text.append(i > 0 ? " " : "").append(row[i]);
            text.append('\n');
        }
        System.out.print(text);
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
