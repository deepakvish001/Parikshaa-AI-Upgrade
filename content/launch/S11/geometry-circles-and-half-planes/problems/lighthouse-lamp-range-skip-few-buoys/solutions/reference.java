import java.io.*;
import java.util.*;

public class Main {
    static double cx, cy, r2, best;

    static boolean has(int[] p) {
        return (p[0] - cx) * (p[0] - cx) + (p[1] - cy) * (p[1] - cy) <= r2 * 1.0000000001 + 1e-7;
    }

    // Smallest circle of points already in random order; returns the rim indexes.
    static int[] circleOf(int[][] p) {
        cx = p[0][0];
        cy = p[0][1];
        r2 = 0;
        int[] rim = {0};
        for (int i = 1; i < p.length; i++) {
            if (has(p[i])) continue;
            cx = p[i][0];
            cy = p[i][1];
            r2 = 0;
            rim = new int[] {i};
            for (int j = 0; j < i; j++) {
                if (has(p[j])) continue;
                double bx = p[j][0] - p[i][0], by = p[j][1] - p[i][1], b2 = bx * bx + by * by;
                cx = p[i][0] + bx / 2;
                cy = p[i][1] + by / 2;
                r2 = b2 / 4;
                rim = new int[] {i, j};
                for (int t = 0; t < j; t++) {
                    if (has(p[t])) continue;
                    double dx = p[t][0] - p[i][0], dy = p[t][1] - p[i][1], c2 = dx * dx + dy * dy;
                    double d = 2 * (bx * dy - by * dx);
                    if (d == 0) continue;
                    double ux = (dy * b2 - by * c2) / d, uy = (bx * c2 - dx * b2) / d;
                    cx = p[i][0] + ux;
                    cy = p[i][1] + uy;
                    r2 = ux * ux + uy * uy;
                    rim = new int[] {i, j, t};
                }
            }
        }
        return rim;
    }

    static void search(int[][] p, int left) {
        int[] rim = circleOf(p);
        best = Math.min(best, r2);  // viz: circle
        if (left == 0) return;
        int[][] front = p.clone();
        Arrays.sort(rim);
        for (int s = 0; s < rim.length; s++) {
            int[] t = front[s];
            front[s] = front[rim[s]];
            front[rim[s]] = t;
        }
        for (int s = 0; s < rim.length; s++) {
            int[][] rest = new int[p.length - 1][];
            System.arraycopy(front, 0, rest, 0, s);
            System.arraycopy(front, s + 1, rest, s, p.length - 1 - s);
            search(rest, left - 1);  // viz: skip
        }
    }

    // k buoys may stay dark; buoys[i] = {x, y}. Return the smallest range.
    static double smallestRange(int k, int[][] buoys) {
        Random gen = new Random(987654321);
        for (int i = buoys.length - 1; i > 0; i--) {
            int j = gen.nextInt(i + 1);
            int[] t = buoys[i];
            buoys[i] = buoys[j];
            buoys[j] = t;
        }
        best = 1e18;
        search(buoys, k);
        return Math.sqrt(best);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] buoys = new int[n][2];
        for (int i = 0; i < n; i++) {
            buoys[i][0] = in.nextInt();
            buoys[i][1] = in.nextInt();
        }
        System.out.println(String.format("%.9f", smallestRange(k, buoys)));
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
