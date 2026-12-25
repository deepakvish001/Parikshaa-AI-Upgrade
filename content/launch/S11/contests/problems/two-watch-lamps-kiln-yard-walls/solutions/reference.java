import java.io.*;
import java.util.*;

public class Main {
    static boolean litWall(int[] xs, int[] ys, int e, long x, long y) {
        int f = e + 1 < xs.length ? e + 1 : 0;
        return (long) (xs[f] - xs[e]) * (y - ys[e]) - (long) (ys[f] - ys[e]) * (x - xs[e]) < 0;
    }
    static int halfOf(long bx, long by, long x, long y) {
        long s = bx * y - by * x;
        return (s > 0 || (s == 0 && bx * x + by * y > 0)) ? 0 : 1;
    }
    static int sliceOf(int[] xs, int[] ys, long ox, long oy, long dx, long dy) {
        long bx = 3L * xs[0] - ox, by = 3L * ys[0] - oy;
        int h = halfOf(bx, by, dx, dy), low = 0, high = xs.length - 1;
        while (low < high) {
            int m = (low + high + 1) / 2;
            long x = 3L * xs[m] - ox, y = 3L * ys[m] - oy;
            int g = halfOf(bx, by, x, y);
            if (g < h || (g == h && x * dy - y * dx >= 0)) low = m;
            else high = m - 1;
        }
        return low;
    }
    static int[] stretchOf(int[] xs, int[] ys, long ox, long oy, long x, long y) {
        int n = xs.length;
        long dx = 3 * x - ox, dy = 3 * y - oy;
        if (dx == 0 && dy == 0) return new int[] {0, 0};
        int inside = sliceOf(xs, ys, ox, oy, dx, dy);
        if (!litWall(xs, ys, inside, x, y)) return new int[] {0, 0};
        int dark = sliceOf(xs, ys, ox, oy, -dx, -dy);
        int low = 0, high = (inside - dark + n) % n;
        while (high - low > 1) {
            int m = (low + high) / 2;
            if (litWall(xs, ys, (dark + m) % n, x, y)) high = m;
            else low = m;
        }
        int start = (dark + high) % n;
        low = 0;
        high = (dark - inside + n) % n;
        while (high - low > 1) {
            int m = (low + high) / 2;
            if (litWall(xs, ys, (inside + m) % n, x, y)) low = m;
            else high = m;
        }
        return new int[] {start, (inside + high - start + n) % n};
    }
    // corners counter-clockwise, lamps at (a, b) and (c, d). Return {lit by one or more, lit by both}.
    static int[] litSides(int n, int[] xs, int[] ys, int a, int b, int c, int d) {
        int i = n / 3, j = 2 * n / 3;
        long ox = (long) xs[0] + xs[i] + xs[j], oy = (long) ys[0] + ys[i] + ys[j];
        int[] first = stretchOf(xs, ys, ox, oy, a, b);
        int[] second = stretchOf(xs, ys, ox, oy, c, d);
        int l1 = first[1], l2 = second[1], gap = (second[0] - first[0] + n) % n;
        int both = Math.max(0, Math.min(l1, gap + l2) - gap) + Math.max(0, Math.min(l1, gap + l2 - n));
        return new int[] {l1 + l2 - both, both};  // viz: night
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] xs = new int[n], ys = new int[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextInt();
            ys[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int a = in.nextInt(), b = in.nextInt(), c = in.nextInt(), d = in.nextInt();
            int[] answer = litSides(n, xs, ys, a, b, c, d);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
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
