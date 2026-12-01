import java.io.*;
import java.util.*;

// Mistake: takes hi = (largest - smallest) / c. With c cows there are only c - 1 gaps, so the true
// answer can be (largest - smallest) / (c - 1), which is above this hi and is never tried.
public class Main {
    static int cowsThatFit(long[] x, int c, long d) {
        int placed = 1;
        long last = x[0];
        for (int i = 1; i < x.length; i++) {
            if (x[i] - last >= d) {
                placed++;
                last = x[i];
                if (placed == c) break;
            }
        }
        return placed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        Arrays.sort(x);
        long lo = 0, hi = (x[n - 1] - x[0]) / c;
        long ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (cowsThatFit(x, c, mid) >= c) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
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
