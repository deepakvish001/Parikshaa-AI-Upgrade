import java.io.*;
import java.util.*;

public class Main {
    static long[] X, Y, WX, WY;
    static int n;

    static boolean sea(int k, long px, long py) {
        k %= n;
        int j = (k + 1) % n;
        return (X[j] - X[k]) * (py - Y[k]) - (Y[j] - Y[k]) * (px - X[k]) < 0;
    }

    static int half(long x, long y) {
        long c = WX[0] * y - WY[0] * x;
        return (c > 0 || (c == 0 && WX[0] * x + WY[0] * y > 0)) ? 0 : 1;
    }

    // island: corners counter-clockwise; boats: points {x, y}. Return the number of boats, or -1.
    static int fewestLamps(long[][] island, long[][] boats) {
        n = island.length;
        X = new long[n];
        Y = new long[n];
        WX = new long[n];
        WY = new long[n];
        for (int i = 0; i < n; i++) {
            X[i] = island[i][0];
            Y[i] = island[i][1];
        }
        long gx = X[0] + X[n / 3] + X[2 * n / 3], gy = Y[0] + Y[n / 3] + Y[2 * n / 3];
        for (int i = 0; i < n; i++) {
            WX[i] = 3 * X[i] - gx;
            WY[i] = 3 * Y[i] - gy;
        }
        int[] reach = new int[2 * n + 1];
        for (long[] boat : boats) {
            long px = boat[0], py = boat[1];
            int s;
            if (sea(0, px, py)) s = 0;
            else if (sea(n - 1, px, py)) s = n - 1;
            else {
                int lo = 1, hi = n - 2;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if ((X[mid] - X[0]) * (py - Y[0]) - (Y[mid] - Y[0]) * (px - X[0]) >= 0) lo = mid;
                    else hi = mid - 1;
                }
                if (!sea(lo, px, py)) continue;
                s = lo;
            }
            long dx = gx - 3 * px, dy = gy - 3 * py;
            int hd = half(dx, dy);
            int lo = 0, hi = n - 1;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                int hm = half(WX[mid], WY[mid]);
                if (hm < hd || (hm == hd && WX[mid] * dy - WY[mid] * dx >= 0)) lo = mid;
                else hi = mid - 1;
            }
            int h = lo;
            lo = 1;
            hi = (s - h + n) % n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (sea(h + mid, px, py)) hi = mid;
                else lo = mid + 1;
            }
            int first = (h + lo) % n;
            lo = 0;
            hi = (h - s + n) % n - 1;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (sea(s + mid, px, py)) lo = mid;
                else hi = mid - 1;
            }
            int len = (s + lo - first + n) % n + 1;
            reach[first] = Math.max(reach[first], first + len);  // viz: boat
            reach[first + n] = Math.max(reach[first + n], Math.min(first + n + len, 2 * n));
            if (first + len > n) reach[0] = Math.max(reach[0], first + len - n);
        }
        int far = 0;
        for (int i = 0; i <= 2 * n; i++) {
            far = Math.max(far, Math.max(i, reach[i]));
            reach[i] = Math.min(far, 2 * n);
        }
        int levels = 1;
        while ((1 << levels) <= 2 * n) levels++;
        int[][] jump = new int[levels][];
        jump[0] = reach;
        for (int level = 1; level < levels; level++) {
            jump[level] = new int[2 * n + 1];
            for (int i = 0; i <= 2 * n; i++) jump[level][i] = jump[level - 1][jump[level - 1][i]];
        }
        int best = -1;
        for (int start = 0; start < n; start++) {
            int cur = start, used = 0, goal = start + n;
            for (int level = levels - 1; level >= 0; level--) {
                if (jump[level][cur] < goal) {
                    cur = jump[level][cur];
                    used += 1 << level;
                }
            }
            if (reach[cur] >= goal && (best < 0 || used + 1 < best)) {
                best = used + 1;  // viz: better
            }
            int total = best;  // viz: start
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] island = new long[n][2];
        long[][] boats = new long[m][2];
        for (long[] p : island) {
            p[0] = in.nextLong();
            p[1] = in.nextLong();
        }
        for (long[] p : boats) {
            p[0] = in.nextLong();
            p[1] = in.nextLong();
        }
        System.out.println(fewestLamps(island, boats));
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
