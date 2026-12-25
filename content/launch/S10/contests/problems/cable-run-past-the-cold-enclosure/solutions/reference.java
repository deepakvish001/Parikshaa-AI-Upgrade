import java.io.*;
import java.util.*;

public class Main {
    static int halfOf(long x, long y) {
        return (y > 0 || (y == 0 && x > 0)) ? 0 : 1;
    }

    static boolean before(long ax, long ay, long bx, long by) {
        int ha = halfOf(ax, ay), hb = halfOf(bx, by);
        return ha != hb ? ha < hb : ax * by - ay * bx > 0;
    }

    static int extreme(long[] ox, long[] oy, int base, long nx, long ny) {
        int n = ox.length, lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (before(ox[mid], oy[mid], -ny, nx)) lo = mid + 1;
            else hi = mid;
        }
        return (base + lo) % n;
    }

    static long side(int[][] c, int i, long px, long py, long dx, long dy) {
        int n = c.length;
        int[] v = c[(i % n + n) % n];
        return dx * (v[1] - py) - dy * (v[0] - px);
    }

    // corners counter-clockwise; a run is {x1, y1, x2, y2}. Return 1 or 0 for every run.
    static int[] cableHits(int[][] corners, int[][] runs) {
        int n = corners.length;
        long[] ex = new long[n], ey = new long[n], ox = new long[n], oy = new long[n];
        int base = 0;
        for (int i = 0; i < n; i++) {
            ex[i] = corners[(i + 1) % n][0] - corners[i][0];
            ey[i] = corners[(i + 1) % n][1] - corners[i][1];
            if (before(ex[i], ey[i], ex[base], ey[base])) base = i;
        }
        for (int i = 0; i < n; i++) {
            ox[i] = ex[(base + i) % n];
            oy[i] = ey[(base + i) % n];
        }
        int[] answers = new int[runs.length];
        for (int r = 0; r < runs.length; r++) {
            long px = runs[r][0], py = runs[r][1], qx = runs[r][2], qy = runs[r][3];
            long dx = qx - px, dy = qy - py;
            int top = extreme(ox, oy, base, -dy, dx), bottom = extreme(ox, oy, base, dy, -dx);
            int hit = 1;
            if (side(corners, top, px, py, dx, dy) < 0 || side(corners, bottom, px, py, dx, dy) > 0) {
                hit = 0;  // viz: apart
            } else {
                for (int turn = 0; turn < 2; turn++) {
                    int start = turn == 1 ? top : bottom, stop = turn == 1 ? bottom : top, sign = turn == 1 ? -1 : 1;
                    int lo = 0, hi = (stop - start + n) % n;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        if (sign * side(corners, start + mid, px, py, dx, dy) < 0) lo = mid + 1;
                        else hi = mid;
                    }
                    int k = start + lo;
                    for (int j = k - 2; j < k + 2; j++) {
                        int[] a = corners[(j + n) % n], b = corners[(j + 1 + n) % n];
                        long wx = b[0] - a[0], wy = b[1] - a[1];
                        if (wx * (py - a[1]) - wy * (px - a[0]) < 0 && wx * (qy - a[1]) - wy * (qx - a[0]) < 0) hit = 0;
                    }
                }
            }
            answers[r] = hit;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] corners = new int[n][2], runs = new int[q][4];
        for (int[] c : corners) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        for (int[] r : runs)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int hit : cableHits(corners, runs)) out.append(hit == 1 ? "YES\n" : "NO\n");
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
