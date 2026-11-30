import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the old shape. It makes t with n rows and m columns and fills t[i][j] = g[j][i].
    // On a square grid that is the transpose, but when n != m, g[j] or g[j][i] is past the end
    // of the grid and Java throws ArrayIndexOutOfBoundsException.
    static int[][] transpose(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] t = new int[n][m];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                t[i][j] = g[j][i];
            }
        }
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[][] t = transpose(g);
        StringBuilder out = new StringBuilder();
        for (int[] row : t) {
            for (int k = 0; k < row.length; k++) {
                if (k > 0) out.append(' ');
                out.append(row[k]);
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
