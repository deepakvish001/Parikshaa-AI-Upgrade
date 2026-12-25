import java.io.*;
import java.util.*;

public class Main {
    static long straight(long days, long water) {
        long small = water / days, extra = water % days;
        return (days - extra) * small * small + extra * (small + 1) * (small + 1);
    }

    // a[i] is the water of day i + 1. Return the smallest total damage.
    static long leastDamage(int n, long C, int[] a) {
        // Hulls of the lower wall (0) and the upper wall (1); start is the place of the corner,
        // the last bend that can no longer change, and end is the last point.
        long[][] px = new long[2][n + 1], py = new long[2][n + 1];
        int[] start = new int[2], end = new int[2];
        long cx = 0, cy = 0, damage = 0, total = 0;
        for (int day = 1; day <= n; day++) {
            total += a[day - 1];
            long lowest = day == n ? total : Math.max(0, total - C);
            for (int side = 0; side < 2; side++) {
                long y = side == 0 ? lowest : total, sign = side == 0 ? 1 : -1;
                int back = 1 - side;
                long[] xs = px[side], ys = py[side];
                while (end[side] > start[side]) {
                    int q = end[side], p = q - 1;
                    if (sign * ((ys[q] - ys[p]) * (day - xs[q]) - (y - ys[q]) * (xs[q] - xs[p])) > 0) break;
                    end[side]--;
                }
                if (end[side] == start[side]) {
                    for (int once = 0; once < 1 && end[back] > start[back]; once++) {
                        long nx = px[back][start[back] + 1], ny = py[back][start[back] + 1];
                        if (sign * ((y - cy) * (nx - cx) - (ny - cy) * (day - cx)) <= 0) break;
                        damage += straight(nx - cx, ny - cy);
                        cx = nx;
                        cy = ny;
                        start[back]++;
                    }
                    xs[end[side]] = cx;
                    ys[end[side]] = cy;
                }
                end[side]++;
                xs[end[side]] = day;
                ys[end[side]] = y;  // viz: wall
            }
        }
        return damage + straight(n - cx, total - cy);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long C = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(leastDamage(n, C, a));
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
