import java.io.*;
import java.util.*;

public class Main {
    static long[] xs, ys, area, edge;
    static long inside;

    static long common(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long diff(int i, int j) {
        long rope = common(xs[j] - xs[i], ys[j] - ys[i]);
        long twice = area[j] - area[i] + xs[j] * ys[i] - ys[j] * xs[i];
        long one = (twice - (edge[j] - edge[i] + rope) + 2) / 2;
        return 2 * one - inside + rope - 1;
    }

    // Posts (x[k], y[k]) counter-clockwise. Return the number of fair ropes.
    static long fairRopes(int n, long[] x, long[] y, long d) {
        xs = new long[2 * n];
        ys = new long[2 * n];
        area = new long[2 * n];
        edge = new long[2 * n];
        for (int k = 0; k < 2 * n; k++) {
            xs[k] = x[k % n] - x[0];
            ys[k] = y[k % n] - y[0];
        }
        for (int k = 0; k + 1 < 2 * n; k++) {
            area[k + 1] = area[k] + xs[k] * ys[k + 1] - ys[k] * xs[k + 1];
            edge[k + 1] = edge[k] + common(xs[k + 1] - xs[k], ys[k + 1] - ys[k]);
        }
        inside = (area[n] - edge[n] + 2) / 2;
        long total = 0;
        int lo = 0, hi = 0;
        for (int i = 0; i < n; i++) {
            int last = i + n - 2;
            lo = Math.max(lo, i + 2);
            while (lo <= last && diff(i, lo) < -d) lo++;
            hi = Math.max(hi, lo);
            while (hi <= last && diff(i, hi) <= d) hi++;
            total += hi - lo;  // viz: count
        }
        return total / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        long[] y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(fairRopes(n, x, y, d));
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
