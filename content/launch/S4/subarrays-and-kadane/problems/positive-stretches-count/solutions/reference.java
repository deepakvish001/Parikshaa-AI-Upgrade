import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] r = new long[n + 1];
        for (int i = 1; i <= n; i++) r[i] = in.nextLong();
        // Days are 1-based: pre[i] = r[1] + ... + r[i], pre[0] = 0. Up to 4 * 10^12, so long.
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
        // The stretch of days lo..hi totals pre[hi] - pre[lo - 1]. Try every pair lo <= hi once.
        long count = 0;
        for (int lo = 1; lo <= n; lo++) {
            long base = pre[lo - 1];  // viz: start
            for (int hi = lo; hi <= n; hi++) {
                if (pre[hi] - base > 0) {  // strictly positive: a total of 0 is not good
                    count++;  // viz: good
                }
            }
        }
        System.out.println(count);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
