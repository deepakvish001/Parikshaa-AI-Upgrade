import java.io.*;
import java.util.*;

public class Main {
    static void transform(double[] re, double[] im, double[] wr, double[] wi) {
        int size = re.length;
        for (int i = 1, j = 0; i < size; i++) {
            int bit = size >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) {
                double t = re[i];
                re[i] = re[j];
                re[j] = t;
                t = im[i];
                im[i] = im[j];
                im[j] = t;
            }
        }
        for (int half = 1; half < size; half *= 2)
            for (int s = 0; s < size; s += 2 * half)
                for (int k = 0; k < half; k++) {
                    int lo = s + k, hi = lo + half;
                    double tr = re[hi] * wr[half + k] - im[hi] * wi[half + k];
                    double ti = re[hi] * wi[half + k] + im[hi] * wr[half + k];
                    re[hi] = re[lo] - tr;
                    im[hi] = im[lo] - ti;
                    re[lo] += tr;
                    im[lo] += ti;
                }
    }

    // a[j] is the height of tooth j, b[i] the limit of hole i. Return {least work, smallest turn, number of turns}.
    static long[] bestTurn(int n, int[] a, int[] b) {
        int size = 1;
        while (size < 2 * n) size *= 2;
        double[] wr = new double[size], wi = new double[size], sr = new double[size], si = new double[size];
        for (int half = 1; half < size; half *= 2)
            for (int k = 0; k < half; k++) {
                wr[half + k] = Math.cos(Math.PI * k / half);
                wi[half + k] = Math.sin(Math.PI * k / half);
            }
        for (int v = 1; v <= 8; v++) {
            double[] re = new double[size], im = new double[size];
            for (int i = 0; i < n; i++) {
                re[i] = a[i] >= v ? 1 : 0;
                im[i] = b[n - 1 - i] < v ? 1 : 0;
            }
            transform(re, im, wr, wi);
            for (int k = 0; k < size; k++) {
                int other = (size - k) & (size - 1);
                double pr = re[k], pi = im[k], qr = re[other], qi = -im[other];
                double dr = (pr * pr - pi * pi) - (qr * qr - qi * qi);
                double di = 2 * pr * pi - 2 * qr * qi;
                sr[k] += di * 0.25;  // viz: level
                si[k] -= dr * 0.25;
            }
        }
        for (int k = 0; k < size; k++) si[k] = -si[k];
        transform(sr, si, wr, wi);
        long best = Long.MAX_VALUE, first = 0, times = 0;
        for (int r = 0; r < n; r++) {
            double value = sr[n - 1 + r] + (r > 0 ? sr[r - 1] : 0.0);
            long work = Math.round(value / size);  // viz: fold
            if (work < best) {
                best = work;
                first = r;
                times = 1;
            } else if (work == best) {
                times++;
            }
        }
        return new long[] {best, first, times};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        long[] answer = bestTurn(n, a, b);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
