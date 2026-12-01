import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        // Pass 1: the lowest rent of every lane (row).
        int[] rowMin = new int[n];
        for (int i = 0; i < n; i++) {
            int best = g[i][0];
            for (int j = 1; j < m; j++) best = Math.min(best, g[i][j]);
            rowMin[i] = best;   // viz: rowmin
        }
        // Pass 2: the highest rent of every column.
        int[] colMax = new int[m];
        for (int j = 0; j < m; j++) {
            int best = g[0][j];
            for (int i = 1; i < n; i++) best = Math.max(best, g[i][j]);
            colMax[j] = best;   // viz: colmax
        }
        // Pass 3: a stall is fair when its rent is both its lane's minimum and its column's maximum.
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (g[i][j] == rowMin[i] && g[i][j] == colMax[j])
                    out.append(i + 1).append(' ').append(j + 1).append('\n');   // viz: found
        if (out.length() == 0) out.append("NONE\n");
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
