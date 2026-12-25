import java.io.*;
import java.util.*;

public class Main {
    static double[] drainHeights(long[] xs, long[] ys, long[] asks) {
        int n = xs.length;
        long[][] pts = new long[n][];
        for (int i = 0; i < n; i++) pts[i] = new long[] {xs[i], ys[i]};
        java.util.Arrays.sort(pts, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long[][] low = new long[n][];
        int m = 0;
        for (long[] p : pts) {
            if (m > 0 && low[m - 1][0] == p[0]) continue;
            while (m >= 2) {
                long[] a = low[m - 2], b = low[m - 1];
                if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
                m--;
            }
            low[m++] = p;  // viz: post
        }
        double[] heights = new double[asks.length];
        for (int k = 0; k < asks.length; k++) {
            long X = asks[k];
            int lo = 0, hi = m;
            while (hi - lo > 1) {
                int mid = (lo + hi) / 2;
                if (low[mid][0] <= X) lo = mid;
                else hi = mid;
            }
            double h = low[lo][1];
            if (low[lo][0] != X) {
                long[] a = low[lo], b = low[lo + 1];
                h = a[1] + (double) (b[1] - a[1]) * (X - a[0]) / (b[0] - a[0]);
            }
            heights[k] = h;  // viz: ask
        }
        return heights;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] xs = new long[n], ys = new long[n], asks = new long[q];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) asks[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (double h : drainHeights(xs, ys, asks)) out.append(h).append('\n');
        System.out.print(out);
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
