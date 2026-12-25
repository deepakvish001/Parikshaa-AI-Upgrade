import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return Math.abs(a);
    }

    // Rope i runs from (ax[i], ay[i]) to (bx[i], by[i]). Return the number of bells.
    static int countBells(long[] ax, long[] ay, long[] bx, long[] by) {
        int n = ax.length;
        List<long[]> bells = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            long rx = bx[i] - ax[i], ry = by[i] - ay[i];
            for (int j = 0; j < i; j++) {
                long sx = bx[j] - ax[j], sy = by[j] - ay[j];
                long den = rx * sy - ry * sx;
                if (den == 0) {
                    if ((ax[i] == ax[j] && ay[i] == ay[j]) || (ax[i] == bx[j] && ay[i] == by[j])) bells.add(new long[] {ax[i], ay[i], 1});
                    if ((bx[i] == ax[j] && by[i] == ay[j]) || (bx[i] == bx[j] && by[i] == by[j])) bells.add(new long[] {bx[i], by[i], 1});
                    continue;
                }
                long t = (ax[j] - ax[i]) * sy - (ay[j] - ay[i]) * sx;
                long u = (ax[j] - ax[i]) * ry - (ay[j] - ay[i]) * rx;
                if (den < 0) {
                    den = -den;
                    t = -t;
                    u = -u;
                }
                if (t < 0 || t > den || u < 0 || u > den) continue;
                long x = ax[i] * den + rx * t, y = ay[i] * den + ry * t;
                long g = gcd(gcd(x, y), den);
                bells.add(new long[] {x / g, y / g, den / g});  // viz: bell
            }
        }
        bells.sort((p, q) -> p[0] != q[0] ? Long.compare(p[0], q[0]) : p[1] != q[1] ? Long.compare(p[1], q[1]) : Long.compare(p[2], q[2]));
        int count = 0;
        long[] last = null;
        for (long[] p : bells) {
            if (last == null || p[0] != last[0] || p[1] != last[1] || p[2] != last[2]) count++;
            last = p;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] ax = new long[n], ay = new long[n], bx = new long[n], by = new long[n];
        for (int i = 0; i < n; i++) {
            ax[i] = in.nextLong();
            ay[i] = in.nextLong();
            bx[i] = in.nextLong();
            by[i] = in.nextLong();
        }
        System.out.println(countBells(ax, ay, bx, by));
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
