import java.io.*;
import java.util.*;

public class Main {
    static long best;
    static int first, second;

    static void closestIn(long[][] p, int lo, int hi, long[][] tmp) {
        if (hi - lo < 2) return;
        int mid = (lo + hi) / 2;
        long line = p[mid][0];
        closestIn(p, lo, mid, tmp);
        closestIn(p, mid, hi, tmp);
        int a = lo, b = mid;
        for (int t = lo; t < hi; t++) tmp[t] = b >= hi || (a < mid && p[a][1] <= p[b][1]) ? p[a++] : p[b++];
        System.arraycopy(tmp, lo, p, lo, hi - lo);
        int m = lo;
        for (int i = lo; i < hi; i++) {
            long dx = p[i][0] - line;
            if (dx * dx >= best) continue;
            for (int j = m - 1; j >= lo; j--) {
                long ex = p[i][0] - tmp[j][0], ey = p[i][1] - tmp[j][1];
                if (ey * ey >= best) break;
                if (ex * ex + ey * ey < best) {
                    best = ex * ex + ey * ey;
                    first = (int) p[i][2];
                    second = (int) tmp[j][2];
                }
            }
            tmp[m++] = p[i];
        }
    }

    static long solveGap(long[][] order, boolean[] removed, int k) {
        int m = 0;
        long[][] alive = new long[order.length][];
        for (long[] q : order)
            if (!removed[(int) q[2]]) alive[m++] = q;
        best = Long.MAX_VALUE;
        closestIn(alive, 0, m, new long[m][]);
        long result = best;  // viz: run
        if (k > 0) {
            int[] pair = {first, second};
            for (int post : pair) {
                removed[post] = true;
                result = Math.max(result, solveGap(order, removed, k - 1));
                removed[post] = false;
            }
        }
        return result;
    }

    static long widestGap(long[] xs, long[] ys, int k) {
        long[][] order = new long[xs.length][];
        for (int i = 0; i < xs.length; i++) order[i] = new long[] {xs[i], ys[i], i};
        java.util.Arrays.sort(order, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        return solveGap(order, new boolean[xs.length], k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] xs = new long[n], ys = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        System.out.println(widestGap(xs, ys, k));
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
