import java.io.*;
import java.util.*;

// Mistake: searches the best average as a double, then prints (long) of it. A cast to long
// cuts toward 0, so an average of -2.5 prints -2 instead of -3; and a double search can also
// stop just below a whole number such as 7 and print 6.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n + 1];
        double lo = Double.MAX_VALUE, hi = -Double.MAX_VALUE;
        for (int i = 1; i <= n; i++) {
            p[i] = in.nextLong();
            lo = Math.min(lo, p[i]);
            hi = Math.max(hi, p[i]);
        }
        for (int it = 0; it < 60; it++) {
            double mid = (lo + hi) / 2;
            double[] q = new double[n + 1];
            for (int i = 1; i <= n; i++) q[i] = q[i - 1] + (p[i] - mid);
            double low = Double.MAX_VALUE;
            boolean ok = false;
            for (int i = k; i <= n; i++) {
                low = Math.min(low, q[i - k]);
                if (q[i] - low >= 0) { ok = true; break; }
            }
            if (ok) lo = mid; else hi = mid;
        }
        System.out.println((long) lo);
    }
}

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
