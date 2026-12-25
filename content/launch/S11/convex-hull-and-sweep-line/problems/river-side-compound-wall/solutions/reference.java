import java.io.*;
import java.util.*;

public class Main {
    static long turnOf(long[] a, long[] b, long[] c) {
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    }

    static long[][] hullOf(long[][] pts) {
        int n = pts.length;
        java.util.Arrays.sort(pts, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long[][] out = new long[2 * n + 2][];
        int m = 0;
        for (int pass = 0; pass < 2; pass++) {
            int base = m;
            for (int k = 0; k < n; k++) {
                long[] p = pts[pass == 0 ? k : n - 1 - k];
                while (m >= base + 2 && turnOf(out[m - 2], out[m - 1], p) <= 0) m--;
                out[m++] = p;
            }
            m--;
        }
        return java.util.Arrays.copyOf(out, m);
    }

    static long along(long[][] h, long[] a, long ex, long ey, int k) {
        long[] p = h[k % h.length];
        return ex * (p[0] - a[0]) + ey * (p[1] - a[1]);
    }

    static long high(long[][] h, long[] a, long ex, long ey, int k) {
        long[] p = h[k % h.length];
        return ex * (p[1] - a[1]) - ey * (p[0] - a[0]);
    }

    static double shortestWall(long[] xs, long[] ys) {
        long[][] pts = new long[xs.length][];
        for (int i = 0; i < xs.length; i++) pts[i] = new long[] {xs[i], ys[i]};
        long[][] h = hullOf(pts);
        int m = h.length;
        if (m == 2) return Math.hypot(h[1][0] - h[0][0], h[1][1] - h[0][1]);
        double best = 1e30;
        int front = 1, far = 1, back = 1;
        for (int i = 0; i < m; i++) {
            long[] a = h[i];
            long ex = h[(i + 1) % m][0] - a[0], ey = h[(i + 1) % m][1] - a[1];
            while (along(h, a, ex, ey, front + 1) >= along(h, a, ex, ey, front)) front++;
            if (i == 0) far = front;
            while (high(h, a, ex, ey, far + 1) >= high(h, a, ex, ey, far)) far++;
            if (i == 0) back = far;
            while (along(h, a, ex, ey, back + 1) <= along(h, a, ex, ey, back)) back++;
            double value = (along(h, a, ex, ey, front) - along(h, a, ex, ey, back) + 2 * high(h, a, ex, ey, far)) / Math.hypot(ex, ey);
            best = Math.min(best, value);  // viz: side
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.printf("%.9f%n", shortestWall(xs, ys));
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
