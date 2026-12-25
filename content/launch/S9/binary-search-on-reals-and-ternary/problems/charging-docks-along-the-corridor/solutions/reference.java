import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest range.
    static double minRange(int[] x, int[] y, int k) {
        double low = 0;
        for (int b : y) {
            low = Math.max(low, b);  // viz: point
        }
        double high = low + 2000001.0;
        int n = x.length;
        double[][] spans = new double[n][2];
        for (int it = 0; it < 55; it++) {
            double mid = (low + high) / 2;
            for (int i = 0; i < n; i++) {
                double h = Math.sqrt(mid * mid - (double) y[i] * y[i]);
                spans[i][0] = x[i] + h;
                spans[i][1] = x[i] - h;
            }
            java.util.Arrays.sort(spans, (p, q) -> Double.compare(p[0], q[0]));
            int used = 0;
            double last = -1e18;
            for (double[] s : spans)
                if (s[1] > last) {
                    used++;
                    last = s[0];
                }
            if (used <= k) high = mid;
            else low = mid;
        }
        return high;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(String.format(java.util.Locale.US, "%.9f", minRange(x, y, k)));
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
