import java.io.*;
import java.util.*;

public class Main {
    static void transform(double[] re, double[] im, double[] c, double[] sn) {
        int n = re.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) {
                double x = re[i];
                re[i] = re[j];
                re[j] = x;
                x = im[i];
                im[i] = im[j];
                im[j] = x;
            }
        }
        for (int half = 1; half < n; half *= 2) {
            int step = n / (2 * half);
            for (int start = 0; start < n; start += 2 * half)
                for (int i = 0; i < half; i++) {
                    int u = start + i, v = u + half;
                    double x = re[v] * c[i * step] - im[v] * sn[i * step];
                    double y = re[v] * sn[i * step] + im[v] * c[i * step];
                    re[v] = re[u] - x;
                    im[v] = im[u] - y;
                    re[u] += x;
                    im[u] += y;
                }
        }
    }

    static long[] multiply(int[] a, int[] b) {
        int n = 1;
        while (n < a.length + b.length) n *= 2;
        double[] c = new double[n / 2 + 1], sn = new double[n / 2 + 1];
        for (int i = 0; i < n / 2; i++) {
            c[i] = Math.cos(2 * Math.PI * i / n);
            sn[i] = Math.sin(2 * Math.PI * i / n);
        }
        double[] ar = new double[n], ai = new double[n], br = new double[n], bi = new double[n];
        for (int i = 0; i < a.length; i++) ar[i] = a[i];
        for (int i = 0; i < b.length; i++) br[i] = b[i];
        transform(ar, ai, c, sn);
        transform(br, bi, c, sn);
        for (int i = 0; i < n; i++) {
            double x = ar[i] * br[i] - ai[i] * bi[i];
            double y = ar[i] * bi[i] + ai[i] * br[i];
            ar[i] = x;
            ai[i] = -y;
        }
        transform(ar, ai, c, sn);
        long[] out = new long[n];
        for (int i = 0; i < n; i++) out[i] = Math.round(ar[i] / n);
        return out;
    }

    // return the starts (counted from 1) at which the pulse appears
    static int[] findPulse(int[] s, int[] t) {
        int n = s.length, m = t.length, first = -1;
        int[] weight = new int[m], reversed = new int[m], square = new int[n];
        long known = 0, pulseSum = 0, pulseSquares = 0;
        for (int i = 0; i < m; i++) {
            reversed[m - 1 - i] = t[i];
            if (t[i] != 0) {
                weight[m - 1 - i] = 1;
                known++;
                if (first < 0) first = i;
            }
            pulseSum += t[i];
            pulseSquares += (long) t[i] * t[i];
        }
        for (int i = 0; i < n; i++) square[i] = s[i] * s[i];
        long[] squares = multiply(weight, square);
        long[] crossed = multiply(reversed, s);
        long[] plain = multiply(weight, s);
        int[] found = new int[n];
        int count = 0;
        for (int d = 0; d + m <= n; d++) {
            long c = s[d + first] - t[first];
            int k = m - 1 + d;
            long total = squares[k] - 2 * crossed[k] - 2 * c * plain[k] + pulseSquares + 2 * c * pulseSum + known * c * c;  // viz: check
            if (total == 0) found[count++] = d + 1;
        }
        return Arrays.copyOf(found, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] s = new int[n], t = new int[m];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        for (int i = 0; i < m; i++) t[i] = in.nextInt();
        int[] starts = findPulse(s, t);
        System.out.println(starts.length);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < starts.length; i++) line.append(i > 0 ? " " : "").append(starts[i]);
        if (starts.length > 0) System.out.println(line);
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
