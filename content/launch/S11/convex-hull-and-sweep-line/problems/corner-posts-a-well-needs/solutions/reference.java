import java.io.*;
import java.util.*;

public class Main {
    static long turnOf(long[] xs, long[] ys, int i, int j, long px, long py) {
        return (xs[j] - xs[i]) * (py - ys[i]) - (ys[j] - ys[i]) * (px - xs[i]);
    }

    static int[] criticalCorners(long[] xs, long[] ys, long[] wx, long[] wy) {
        int n = xs.length;
        int[] result = new int[wx.length];
        for (int w = 0; w < wx.length; w++) {
            long px = wx[w], py = wy[w];
            if (turnOf(xs, ys, 0, 1, px, py) < 0 || turnOf(xs, ys, 0, n - 1, px, py) > 0) {
                result[w] = -1;
                continue;
            }
            int lo = 1, hi = n - 1;
            while (hi - lo > 1) {
                int mid = (lo + hi) / 2;
                if (turnOf(xs, ys, 0, mid, px, py) >= 0) lo = mid;
                else hi = mid;
            }
            if (turnOf(xs, ys, lo, lo + 1, px, py) < 0) {
                result[w] = -1;
                continue;
            }
            int[] near = {lo, (lo + 1) % n, n - 1, 0, 1};
            int needed = 0;
            for (int a = 0; a < near.length; a++) {
                boolean seen = false;
                for (int b = 0; b < a; b++)
                    if (near[b] == near[a]) seen = true;
                int i = near[a];
                if (!seen && turnOf(xs, ys, (i + n - 1) % n, (i + 1) % n, px, py) < 0) needed++;
            }
            result[w] = needed;  // viz: well
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] xs = new long[n], ys = new long[n], wx = new long[q], wy = new long[q];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) {
            wx[i] = in.nextLong();
            wy[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int value : criticalCorners(xs, ys, wx, wy)) out.append(value).append('\n');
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
