import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the grids in int. The paint of a big rectangle passes 2^31 - 1 (and even one tile
    // can reach 5 * 10^9 at the limits), so the int wraps around and prints a wrong number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[][] D = new int[n + 2][m + 2];
        for (int t = 0; t < k; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt(), v = in.nextInt();
            D[r1][c1] += v;
            D[r1][c2 + 1] -= v;
            D[r2 + 1][c1] -= v;
            D[r2 + 1][c2 + 1] += v;
        }
        int[][] g = new int[n + 1][m + 1], P = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
                P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
            }
        }
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            out.append(P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]).append('\n');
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
