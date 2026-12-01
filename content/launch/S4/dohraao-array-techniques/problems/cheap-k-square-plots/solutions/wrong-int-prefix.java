import java.io.*;
import java.util.*;

// Wrong: keeps the prefix table in int. With rents near 10^9 the totals pass 2^31 - 1 and wrap
// around, so squares are compared with S using garbage totals.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        long S = in.nextLong();
        int[][] P = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            int run = 0;
            for (int j = 1; j <= m; j++) {
                run += in.nextInt();
                P[i][j] = P[i - 1][j] + run;
            }
        }
        long count = 0;
        for (int r = 1; r <= n - k + 1; r++)
            for (int c = 1; c <= m - k + 1; c++) {
                int r2 = r + k - 1, c2 = c + k - 1;
                int total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
                if (total <= S) count++;
            }
        System.out.println(count);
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
