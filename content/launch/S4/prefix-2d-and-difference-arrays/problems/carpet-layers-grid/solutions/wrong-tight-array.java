import java.io.*;
import java.util.*;

public class Main {
    // Bug: D is exactly n x m (0-based tiles). A carpet that reaches the last column writes
    // D[r][m] and one that reaches the last row writes D[n][c]: both are outside the array,
    // so Java throws ArrayIndexOutOfBoundsException.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] D = new int[n][m];
        for (int t = 0; t < k; t++) {
            int r1 = in.nextInt() - 1, c1 = in.nextInt() - 1, r2 = in.nextInt() - 1, c2 = in.nextInt() - 1, v = in.nextInt();
            D[r1][c1] += v;
            D[r1][c2 + 1] -= v;
            D[r2 + 1][c1] -= v;
            D[r2 + 1][c2 + 1] += v;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (j > 0) D[i][j] += D[i][j - 1];
                if (i > 0) D[i][j] += D[i - 1][j];
                if (i > 0 && j > 0) D[i][j] -= D[i - 1][j - 1];
                if (j > 0) out.append(' ');
                out.append(D[i][j]);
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
