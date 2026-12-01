import java.io.*;
import java.util.*;

public class Main {
    // Check each pair once: cell (i, j) above the diagonal against its partner (j, i) below it.
    static boolean isSymmetric(int[][] g) {
        int n = g.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int a = g[i][j];
                int b = g[j][i];
                if (a != b) {  // viz: check
                    return false;
                }
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] g = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) g[i][j] = in.nextInt();
        System.out.println(isSymmetric(g) ? "YES" : "NO");
    }
}

// Reads input fast. You only call in.nextInt() / in.nextLong().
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
