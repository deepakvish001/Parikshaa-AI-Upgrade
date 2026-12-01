import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] a = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            int r = 0, c = m - 1;  // viz: start
            long v;
            while (r < n && c >= 0) {
                v = a[r][c];
                if (v == x) break;
                if (v > x) {
                    c--;  // viz: left
                } else {
                    r++;  // viz: down
                }
            }
            if (r < n && c >= 0) {
                out.append(r + 1).append(' ').append(c + 1).append('\n');  // viz: found
            } else {
                out.append("NOT FOUND\n");  // viz: missing
            }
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
