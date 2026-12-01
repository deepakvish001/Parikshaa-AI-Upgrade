import java.io.*;
import java.util.*;

// Correct answers, but too slow: for every request it scans the rows from the top, each row from the
// right, until it meets x. When x lives only in the bottom rows, that is almost all n * m cells per
// request: 10^5 cells times about 9 * 10^4 requests is close to 10^10 checks.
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
            String ans = "NOT FOUND";
            search:
            for (int i = 0; i < n; i++) {
                for (int j = m - 1; j >= 0; j--) {
                    if (a[i][j] == x) {
                        ans = (i + 1) + " " + (j + 1);
                        break search;
                    }
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
