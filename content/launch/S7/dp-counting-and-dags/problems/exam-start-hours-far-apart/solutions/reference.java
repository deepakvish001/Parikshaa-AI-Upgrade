import java.io.*;
import java.util.*;

public class Main {
    // paper i may start from lo[i] to hi[i]; neighbours differ by at least g. Return the count mod 1000000007.
    static int countTimetables(int h, int g, int[] lo, int[] hi) {
        long mod = 1000000007;
        long[] prev = new long[h + 1];
        long[] pre = new long[h + 1];
        for (int x = lo[0]; x <= hi[0]; x++) prev[x] = 1;
        for (int i = 1; i < lo.length; i++) {
            for (int x = 1; x <= h; x++) pre[x] = (pre[x - 1] + prev[x]) % mod;
            long[] cur = new long[h + 1];
            for (int x = lo[i]; x <= hi[i]; x++) {
                long near = 0;
                if (g > 0) near = pre[Math.min(h, x + g - 1)] - pre[Math.max(0, x - g)];
                cur[x] = ((pre[h] - near) % mod + mod) % mod;  // viz: cell
            }
            prev = cur;
        }
        long total = 0;
        for (long v : prev) total = (total + v) % mod;
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        int g = in.nextInt();
        int[] lo = new int[n];
        int[] hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(countTimetables(h, g, lo, hi));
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
