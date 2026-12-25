import java.io.*;
import java.util.*;

public class Main {
    static int halfOf(long dx, long dy) {
        return dy > 0 || (dy == 0 && dx > 0) ? 0 : 1;
    }

    static int firstFrom(long[] x, long[] y, long dx, long dy) {
        int n = x.length, h = halfOf(dx, dy), low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            long ex = x[(mid + 1) % n] - x[mid], ey = y[(mid + 1) % n] - y[mid];
            int eh = halfOf(ex, ey);
            if (eh < h || (eh == h && ex * dy - ey * dx > 0)) low = mid + 1;
            else high = mid;
        }
        return low % n;
    }

    // first offset in [low, high) from the corner `from` whose value times sign is above (or at) zero
    static int firstAt(long[] x, long[] y, long dx, long dy, long base, int from, int low, int high, int sign, boolean orZero) {
        int n = x.length;
        while (low < high) {
            int mid = (low + high) / 2, i = (from + mid) % n;
            long value = sign * (dx * y[i] - dy * x[i] - base);
            if (value > 0 || (orZero && value == 0)) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    // The posts are anticlockwise. Return {left1, right1, left2, right2, ...}.
    static int[] countSides(long[] x, long[] y, long[] ax, long[] ay, long[] bx, long[] by) {
        int n = x.length, start = 0;
        for (int i = 1; i < n; i++)
            if (y[i] < y[start] || (y[i] == y[start] && x[i] < x[start])) start = i;
        long[] px = new long[n], py = new long[n];
        for (int i = 0; i < n; i++) {
            px[i] = x[(start + i) % n];
            py[i] = y[(start + i) % n];
        }
        int[] out = new int[2 * ax.length];
        for (int j = 0; j < ax.length; j++) {
            long dx = bx[j] - ax[j], dy = by[j] - ay[j], base = dx * ay[j] - dy * ax[j];
            int lowest = firstFrom(px, py, dx, dy), highest = firstFrom(px, py, -dx, -dy);
            int rise = (highest - lowest + n) % n, fall = n - rise;
            int left = rise + 1 - firstAt(px, py, dx, dy, base, lowest, 0, rise + 1, 1, false);
            left += firstAt(px, py, dx, dy, base, highest, 1, fall, -1, true) - 1;
            int right = firstAt(px, py, dx, dy, base, lowest, 0, rise + 1, 1, true);
            right += fall - firstAt(px, py, dx, dy, base, highest, 1, fall, -1, false);
            out[2 * j] = left;  // viz: path
            out[2 * j + 1] = right;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] x = new long[n], y = new long[n], ax = new long[q], ay = new long[q], bx = new long[q], by = new long[q];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        for (int i = 0; i < q; i++) {
            ax[i] = in.nextLong();
            ay[i] = in.nextLong();
            bx[i] = in.nextLong();
            by[i] = in.nextLong();
        }
        int[] out = countSides(x, y, ax, ay, bx, by);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < q; i++) text.append(out[2 * i]).append(' ').append(out[2 * i + 1]).append('\n');
        System.out.print(text);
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
