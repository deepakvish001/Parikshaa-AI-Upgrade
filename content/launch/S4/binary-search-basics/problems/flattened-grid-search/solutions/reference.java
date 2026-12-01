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
            // The plain search template over the places 0..total - 1.
            int lo = 0, hi = total - 1, fr = -1, fc = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                int r = mid / m, c = mid % m;
                if (g[r][c] == x) {   // viz: probe
                    fr = r;
                    fc = c;
                    break;
                }
                if (g[r][c] < x) lo = mid + 1;
                else hi = mid - 1;
            }
            if (fr >= 0) {
                out.append(fr + 1).append(' ').append(fc + 1);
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
