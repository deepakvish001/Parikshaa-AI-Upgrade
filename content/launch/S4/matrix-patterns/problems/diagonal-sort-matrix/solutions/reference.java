import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        // every slant (i - j fixed) starts in column 0 or in row 0:
        // (n - 1, 0), ..., (0, 0), then (0, 1), ..., (0, m - 1)
        int[] startI = new int[n + m - 1], startJ = new int[n + m - 1];
        int cnt = 0;
        for (int i = n - 1; i >= 0; i--) { startI[cnt] = i; startJ[cnt] = 0; cnt++; }
        for (int j = 1; j < m; j++) { startI[cnt] = 0; startJ[cnt] = j; cnt++; }
        int done = 0;
        int[] vals = new int[Math.min(n, m)];
        for (int s = 0; s < cnt; s++) {
            int si = startI[s], sj = startJ[s];
            int k = Math.min(n - si, m - sj);   // cells on this slant
            for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
            Arrays.sort(vals, 0, k);
            for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[t];
            done++;   // viz: slant
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (j > 0) out.append(' ');
                out.append(g[i][j]);
            }
            out.append('\n');   // viz: row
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
