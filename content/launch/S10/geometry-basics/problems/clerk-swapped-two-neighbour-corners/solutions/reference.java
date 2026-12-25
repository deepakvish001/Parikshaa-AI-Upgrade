import java.io.*;
import java.util.*;

public class Main {
    static int turnOf(long ax, long ay, long bx, long by, long cx, long cy) {
        return Long.signum((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
    }

    // the first two sides that meet where they should not, or null
    static int[] badPair(long[] x, long[] y) {
        int n = x.length;
        for (int i = 0; i < n; i++) {
            int i1 = (i + 1) % n, i2 = (i + 2) % n;
            long ax = x[i], ay = y[i], bx = x[i1], by = y[i1];  // viz: side
            if (turnOf(ax, ay, bx, by, x[i2], y[i2]) == 0 && (ax - bx) * (x[i2] - bx) + (ay - by) * (y[i2] - by) > 0) return new int[] {i, i1};
            for (int j = i + 2; j < (i == 0 ? n - 1 : n); j++) {
                int j1 = (j + 1) % n;
                long px = x[j], py = y[j], qx = x[j1], qy = y[j1];
                if (Math.min(px, qx) > Math.max(ax, bx) || Math.max(px, qx) < Math.min(ax, bx)) continue;
                if (Math.min(py, qy) > Math.max(ay, by) || Math.max(py, qy) < Math.min(ay, by)) continue;
                if (turnOf(ax, ay, bx, by, px, py) * turnOf(ax, ay, bx, by, qx, qy) > 0) continue;
                if (turnOf(px, py, qx, qy, ax, ay) * turnOf(px, py, qx, qy, bx, by) > 0) continue;
                return new int[] {i, j};
            }
        }
        return null;
    }

    static void exchange(long[] a, int i, int j) {
        long t = a[i];
        a[i] = a[j];
        a[j] = t;
    }

    // Corner i of the list is (x[i], y[i]). Return 0, k or -1.
    static int swappedPair(long[] x, long[] y) {
        int n = x.length;
        int[] found = badPair(x, y);
        if (found == null) return 0;
        TreeSet<Integer> near = new TreeSet<>();
        for (int side : found)
            for (int step = -1; step <= 1; step++) near.add((side + step + n) % n);
        for (int k : near) {
            int other = (k + 1) % n;
            exchange(x, k, other);
            exchange(y, k, other);
            boolean good = badPair(x, y) == null;
            exchange(x, k, other);
            exchange(y, k, other);
            if (good) return k + 1;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(swappedPair(x, y));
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
