import java.io.*;
import java.util.*;

public class Main {
    // Bug: writes each sorted slant back from the largest down, so every slant ends up in
    // decreasing order going down.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        int[] vals = new int[Math.min(n, m)];
        for (int s = 0; s < n + m - 1; s++) {
            int si = s < n ? n - 1 - s : 0;
            int sj = s < n ? 0 : s - n + 1;
            int k = Math.min(n - si, m - sj);
            for (int t = 0; t < k; t++) vals[t] = g[si + t][sj + t];
            Arrays.sort(vals, 0, k);
            for (int t = 0; t < k; t++) g[si + t][sj + t] = vals[k - 1 - t];
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (j > 0) out.append(' ');
                out.append(g[i][j]);
            }
            out.append('\n');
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
