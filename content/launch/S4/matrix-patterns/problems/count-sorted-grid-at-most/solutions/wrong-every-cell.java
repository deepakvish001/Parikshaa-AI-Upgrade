import java.io.*;
import java.util.*;

// Correct but too slow: for every budget it looks at all n * m cells again.
// That is O(n * m) per budget, 5 * 10^9 checks for a 500 x 500 chart and 2 * 10^4 budgets.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int x = in.nextInt();
            int c = 0;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++)
                    if (g[i][j] <= x) c++;
            out.append(c).append('\n');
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
}
