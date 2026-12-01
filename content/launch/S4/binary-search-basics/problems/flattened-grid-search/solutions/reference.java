import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[][] g = new long[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextLong();
        int total = n * m;
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            // Read the rack as 1 sorted list: reading place i is shelf i / m, slot i % m.
            // Find the first place i with code >= x.
            int lo = 0, hi = total;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                int r = mid / m, c = mid % m;
                if (g[r][c] >= x) {   // viz: probe
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            if (lo < total && g[lo / m][lo % m] == x) {
                out.append(lo / m + 1).append(' ').append(lo % m + 1);
            } else {
                out.append("-1");
            }
            out.append('\n');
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
