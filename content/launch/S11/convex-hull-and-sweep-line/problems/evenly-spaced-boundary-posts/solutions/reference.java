import java.io.*;
import java.util.*;

public class Main {
    static long turnOf(long[] a, long[] b, long[] c) {
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    }

    static long gcdOf(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long[][] chainOf(long[][] pts) {
        long[][] out = new long[pts.length][];
        int m = 0;
        for (long[] p : pts) {
            while (m >= 2 && turnOf(out[m - 2], out[m - 1], p) < 0) m--;
            out[m++] = p;
        }
        return java.util.Arrays.copyOf(out, m);
    }

    static long postsToAdd(long[] xs, long[] ys) {
        int n = xs.length;
        long[][] pts = new long[n][];
        for (int i = 0; i < n; i++) pts[i] = new long[] {xs[i], ys[i]};
        java.util.Arrays.sort(pts, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        boolean flat = true;
        for (long[] p : pts)
            if (turnOf(pts[0], pts[n - 1], p) != 0) flat = false;
        long[][] back = new long[n][];
        for (int i = 0; i < n; i++) back[i] = pts[n - 1 - i];
        long[][][] paths = flat ? new long[][][] {chainOf(pts)} : new long[][][] {chainOf(pts), chainOf(back)};
        long total = 0;
        for (long[][] path : paths) {
            long[] start = path[0];
            long step = 0, inner = 0;
            for (int i = 1; i < path.length; i++) {
                long[] p = path[i];
                long full = gcdOf(p[0] - start[0], p[1] - start[1]);
                step = gcdOf(step, full);
                if (i + 1 < path.length && turnOf(start, p, path[i + 1]) == 0) {
                    inner++;
                    continue;
                }
                total += full / step - 1 - inner;  // viz: side
                start = p;
                step = 0;
                inner = 0;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.println(postsToAdd(xs, ys));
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
