import java.io.*;
import java.util.*;

public class Main {
    static long[] xs, ys, tx, ty;

    static long sq(long v) { return v * v; }

    // Points lo..hi-1 are sorted by x on entry and sorted by y on return.
    // Returns the smallest squared distance among them. Depth is about log2(n).
    static long closest(int lo, int hi) {
        int n = hi - lo;
        if (n <= 3) {
            long best = Long.MAX_VALUE;
            for (int i = lo; i < hi; i++)
                for (int j = i + 1; j < hi; j++) best = Math.min(best, sq(xs[i] - xs[j]) + sq(ys[i] - ys[j]));
            // sort these few points by y (insertion sort)
            for (int i = lo + 1; i < hi; i++)
                for (int j = i; j > lo && ys[j - 1] > ys[j]; j--) {
                    long t = ys[j]; ys[j] = ys[j - 1]; ys[j - 1] = t;
                    t = xs[j]; xs[j] = xs[j - 1]; xs[j - 1] = t;
                }
            return best;  // viz: base
        }
        int mid = lo + n / 2;
        long midx = xs[mid];  // the dividing line x = midx
        long bl = closest(lo, mid);
        long br = closest(mid, hi);
        long best = Math.min(bl, br);
        // Merge the two halves by y.
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) {
            if (ys[i] <= ys[j]) { tx[k] = xs[i]; ty[k++] = ys[i++]; }
            else { tx[k] = xs[j]; ty[k++] = ys[j++]; }
        }
        while (i < mid) { tx[k] = xs[i]; ty[k++] = ys[i++]; }
        while (j < hi) { tx[k] = xs[j]; ty[k++] = ys[j++]; }
        System.arraycopy(tx, lo, xs, lo, n);
        System.arraycopy(ty, lo, ys, lo, n);
        // The strip: points within sqrt(best) of the line, in y order (kept in tx/ty from index lo).
        int m = lo;
        for (int a = lo; a < hi; a++)
            if (sq(xs[a] - midx) < best) { tx[m] = xs[a]; ty[m++] = ys[a]; }
        for (int a = lo; a < m; a++)
            for (int b = a + 1; b < m; b++) {
                long dy = ty[b] - ty[a];
                if (dy * dy >= best) break;
                best = Math.min(best, sq(tx[b] - tx[a]) + dy * dy);
            }
        return best;  // viz: combine
    }

    static long closestPair(long[][] pts) {
        Arrays.sort(pts, (p, q) -> p[0] != q[0] ? Long.compare(p[0], q[0]) : Long.compare(p[1], q[1]));
        int n = pts.length;
        xs = new long[n]; ys = new long[n]; tx = new long[n]; ty = new long[n];
        for (int i = 0; i < n; i++) { xs[i] = pts[i][0]; ys[i] = pts[i][1]; }
        return closest(0, n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] pts = new long[n][2];
        for (int i = 0; i < n; i++) { pts[i][0] = in.nextLong(); pts[i][1] = in.nextLong(); }
        System.out.println(closestPair(pts));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
