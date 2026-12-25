import java.io.*;
import java.util.*;

public class Main {
    // x[i], y[i] are the posts, counter-clockwise. Return the number of good ordered pairs.
    static long countRopes(int[] x, int[] y, long p, long q) {
        int n = x.length;
        long[] rx = new long[2 * n], ry = new long[2 * n], pre = new long[2 * n];
        for (int t = 0; t < 2 * n; t++) {
            rx[t] = x[t % n] - x[0];
            ry[t] = y[t % n] - y[0];
            if (t > 0) pre[t] = pre[t - 1] + rx[t - 1] * ry[t] - ry[t - 1] * rx[t];
        }
        long most = pre[n] - q, good = 0;
        int lo = 1, hi = 1;
        for (int i = 0; i < n; i++) {
            lo = Math.max(lo, i + 1);
            hi = Math.max(hi, i + 1);
            while (lo < i + n && pre[lo] - pre[i] + rx[lo] * ry[i] - ry[lo] * rx[i] < p) lo++;
            while (hi < i + n && pre[hi] - pre[i] + rx[hi] * ry[i] - ry[hi] * rx[i] <= most) hi++;
            good += Math.max(0, hi - lo);  // viz: add
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong(), q = in.nextLong();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(countRopes(x, y, p, q));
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
