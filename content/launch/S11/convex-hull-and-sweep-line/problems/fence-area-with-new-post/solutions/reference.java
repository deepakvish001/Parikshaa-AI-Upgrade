import java.io.*;
import java.util.*;

public class Main {
    static int wedge(long[] vx, long[] vy, long x, long y) {
        int lo = 1, hi = vx.length - 1;
        while (hi - lo > 1) {
            int mid = (lo + hi) / 2;
            if (vx[mid] * y - vy[mid] * x >= 0) lo = mid;
            else hi = mid;
        }
        return lo;
    }

    static boolean seen(long[] vx, long[] vy, long x, long y, int j) {
        int n = vx.length;
        j = (j % n + n) % n;
        int k = (j + 1) % n;
        return (vx[k] - vx[j]) * (y - vy[j]) - (vy[k] - vy[j]) * (x - vx[j]) < 0;
    }

    static long[] grownAreas(long[] xs, long[] ys, long[] px, long[] py) {
        int n = xs.length;
        long[] vx = new long[n], vy = new long[n], pref = new long[n + 1], result = new long[px.length];
        for (int j = 0; j < n; j++) {
            vx[j] = xs[j] - xs[0];
            vy[j] = ys[j] - ys[0];
        }
        for (int j = 0; j < n; j++) {
            int k = (j + 1) % n;
            pref[j + 1] = pref[j] + vx[j] * vy[k] - vy[j] * vx[k];
        }
        long total = pref[n];
        for (int w = 0; w < px.length; w++) {
            long x = px[w] - xs[0], y = py[w] - ys[0];
            boolean first = vx[1] * y - vy[1] * x < 0;
            boolean last = vx[n - 1] * y - vy[n - 1] * x > 0;
            int a, b;
            if (first && last) {
                a = 0;
                b = wedge(vx, vy, -x, -y);
            } else if (first) {
                a = 0;
                b = n - 1;
            } else if (last) {
                a = n - 1;
                b = 0;
            } else {
                a = wedge(vx, vy, x, y);
                b = 0;
                if (!seen(vx, vy, x, y, a)) {
                    result[w] = total;
                    continue;
                }
            }
            int lo = 1, hi = (b - a + n) % n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (seen(vx, vy, x, y, a + mid)) lo = mid + 1;
                else hi = mid;
            }
            int end = (a + lo) % n;
            lo = 1;
            hi = (a - b + n) % n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (seen(vx, vy, x, y, a - mid)) lo = mid + 1;
                else hi = mid;
            }
            int start = (a - lo + 1 + n) % n;
            long chain = pref[end] - pref[start] + (end < start ? total : 0);
            long cross = x * (vy[start] - vy[end]) - y * (vx[start] - vx[end]);
            result[w] = total - chain - cross;  // viz: place
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] xs = new long[n], ys = new long[n], px = new long[q], py = new long[q];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) {
            px[i] = in.nextLong();
            py[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long value : grownAreas(xs, ys, px, py)) out.append(value).append('\n');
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
