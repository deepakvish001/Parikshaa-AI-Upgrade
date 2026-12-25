import java.io.*;
import java.util.*;

public class Main {
    // printers[i] = {t, c, r}. Return the smallest minute with m gears.
    static long earliestMinute(long[][] printers, int k, long m) {
        int n = printers.length;
        long low = 0, high = Long.MAX_VALUE;
        for (long[] p : printers) high = Math.min(high, (m + p[1] - 1) / p[1] * (p[1] * p[0] + p[2]));
        long[] made = new long[n];
        while (high - low > 1) {
            long mid = (low + high) / 2;
            for (int i = 0; i < n; i++) {
                long t = printers[i][0], c = printers[i][1], length = c * t + printers[i][2];
                made[i] = Math.min(m, mid / length * c + Math.min(c, mid % length / t));
            }
            Arrays.sort(made);
            long total = 0;
            for (int i = n - 1; i >= n - k; i--) total += made[i];  // viz: check
            if (total >= m) high = mid;
            else low = mid;
        }
        return high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long m = in.nextLong();
        long[][] printers = new long[n][3];
        for (long[] p : printers) for (int j = 0; j < 3; j++) p[j] = in.nextLong();
        System.out.println(earliestMinute(printers, k, m));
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
