import java.io.*;
import java.util.*;

public class Main {
    static int[] sweepOrder(long ox, long oy, long sx, long sy, long[] x, long[] y) {
        int n = x.length;
        long[][] v = new long[n][];
        for (int i = 0; i < n; i++) {
            long dx = x[i] - ox, dy = y[i] - oy;
            long turn = dx * sy - dy * sx;
            long half = (turn > 0 || (turn == 0 && sx * dx + sy * dy > 0)) ? 0 : 1;
            v[i] = new long[] {half, dx, dy, dx * dx + dy * dy, i + 1};  // viz: place
        }
        java.util.Arrays.sort(v, (a, b) -> {
            if (a[0] != b[0]) return Long.compare(a[0], b[0]);
            long cross = a[1] * b[2] - a[2] * b[1];
            if (cross != 0) return cross < 0 ? -1 : 1;
            if (a[3] != b[3]) return Long.compare(a[3], b[3]);
            return Long.compare(a[4], b[4]);
        });
        int[] out = new int[n];
        for (int i = 0; i < n; i++) out[i] = (int) v[i][4];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long ox = in.nextLong(), oy = in.nextLong(), sx = in.nextLong(), sy = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        StringBuilder s = new StringBuilder();
        for (int id : sweepOrder(ox, oy, sx, sy, x, y)) s.append(s.length() > 0 ? " " : "").append(id);
        System.out.println(s);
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
