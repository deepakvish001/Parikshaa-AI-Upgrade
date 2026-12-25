import java.io.*;
import java.util.*;

public class Main {
    // Corner i is at (x[i], y[i]). Return the number of squares.
    static long countSquares(long[] x, long[] y) {
        int n = x.length;
        long area = 0, left = x[0], right = x[0];
        for (int i = 0; i < n; i++) {
            int j = (i + n - 1) % n;
            area += x[j] * y[i] - y[j] * x[i];
            left = Math.min(left, x[i]);
            right = Math.max(right, x[i]);
        }
        int width = (int) (right - left);
        long[] low = new long[width + 1], high = new long[width + 1];
        for (int i = 0; i < n; i++) {
            int j = (i + n - 1) % n;
            int from = area > 0 ? j : i, to = area > 0 ? i : j;
            long ax = x[from], ay = y[from], bx = x[to], by = y[to];
            if (bx > ax) {
                for (long a = ax; a <= bx; a++) low[(int) (a - left)] = -Math.floorDiv(-(ay * (bx - ax) + (by - ay) * (a - ax)), bx - ax);
            } else if (bx < ax) {
                for (long a = bx; a <= ax; a++) high[(int) (a - left)] = Math.floorDiv(by * (ax - bx) + (ay - by) * (a - bx), ax - bx);
            }
        }
        long total = 0;
        for (int a = 0; a < width; a++) {
            total += Math.max(0, Math.min(high[a], high[a + 1]) - Math.max(low[a], low[a + 1]));  // viz: strip
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(countSquares(x, y));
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
