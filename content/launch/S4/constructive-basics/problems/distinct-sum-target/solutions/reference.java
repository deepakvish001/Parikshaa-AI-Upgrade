import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        final long CAP = 1000000000L;
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 1; c <= t; c++) {
            long n = in.nextLong(), s = in.nextLong();  // viz: case
            // The smallest total uses 1..n; the largest uses the n numbers just below the cap.
            // n(n+1)/2 reaches 5 * 10^9 and n * CAP reaches 10^14: both need long.
            long low = n * (n + 1) / 2;
            long high = n * CAP - n * (n - 1) / 2;
            if (s < low || s > high) {
                out.append("-1\n");  // viz: none
                continue;
            }
            // Start from 1..n and push the extra into the top tickets: ticket i may grow up to
            // CAP - (n - i), so the tickets stay different and in increasing order.
            int m = (int) n;
            long[] a = new long[m + 1];
            for (int i = 1; i <= m; i++) a[i] = i;
            long extra = s - low;
            for (int i = m; extra > 0; i--) {
                long add = Math.min(extra, CAP - (n - i) - a[i]);
                a[i] += add;
                extra -= add;  // viz: raise
            }
            for (int i = 1; i <= m; i++) out.append(a[i]).append(i == m ? '\n' : ' ');
        }
        System.out.print(out);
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
