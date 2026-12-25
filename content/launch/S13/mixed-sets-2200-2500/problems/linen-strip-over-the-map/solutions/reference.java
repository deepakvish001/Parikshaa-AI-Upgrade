import java.io.*;
import java.util.*;

public class Main {
    // Return {p, q}: the square of the smallest width is p / q in lowest terms.
    static long[] narrowestStrip(int n, long W, int[] x, int[] y, int[] g) {
        if (n == 1) return new long[] {0, 1};
        int[][] chests = new int[n][];
        for (int i = 0; i < n; i++) chests[i] = new int[] {x[i], y[i], g[i]};
        Arrays.sort(chests, (s, t) -> s[0] != t[0] ? s[0] - t[0] : s[1] - t[1]);
        int m = n * (n - 1) / 2, k = 0;
        int[] first = new int[m], second = new int[m];
        long[] keys = new long[m];
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                long dx = chests[j][0] - chests[i][0], dy = chests[j][1] - chests[i][1];
                // two different slopes differ by more than 1/2^22, so this whole number sorts them exactly
                long slope = dx != 0 ? ((dy + 1001 * dx) << 22) / dx : 2002L << 22;
                keys[k] = slope << 19 | k;
                first[k] = i;
                second[k++] = j;
            }
        }
        Arrays.sort(keys);
        int[] order = new int[n], place = new int[n];
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) {
            order[i] = place[i] = i;
            pre[i + 1] = pre[i] + chests[i][2];
        }
        long p = 1, q = 0;
        for (long key : keys) {
            int i = first[(int) (key & 524287)], j = second[(int) (key & 524287)];
            int a = place[i], b = place[j];  // b == a + 1
            long xi = chests[i][0], yi = chests[i][1];
            long dx = chests[j][0] - xi, dy = chests[j][1] - yi, length = dx * dx + dy * dy;
            int up = firstAtLeast(pre, pre[a] + W);
            if (up <= n) {
                int[] other = chests[order[up - 1]];
                long area = dx * (other[1] - yi) - dy * (other[0] - xi);
                if (area * area * q < p * length) {
                    p = area * area;
                    q = length;
                }
            }
            int down = firstAtLeast(pre, pre[b + 1] - W + 1) - 1;
            if (down >= 0) {
                int[] other = chests[order[down]];
                long area = dx * (other[1] - yi) - dy * (other[0] - xi);
                if (area * area * q < p * length) {
                    p = area * area;
                    q = length;
                }
            }
            order[a] = j;  // viz: turn
            order[b] = i;
            place[i] = b;
            place[j] = a;
            pre[b] = pre[a] + chests[j][2];
        }
        long d = p, r = q;
        while (r != 0) {
            long t = d % r;
            d = r;
            r = t;
        }
        return new long[] {p / d, q / d};
    }

    static int firstAtLeast(long[] pre, long value) {
        int lo = 0, hi = pre.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pre[mid] >= value) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong();
        int[] x = new int[n], y = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        long[] answer = narrowestStrip(n, W, x, y, g);
        System.out.println(answer[0] + " " + answer[1]);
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
