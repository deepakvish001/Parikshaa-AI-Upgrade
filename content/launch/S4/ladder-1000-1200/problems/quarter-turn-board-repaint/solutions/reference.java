import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] g = new char[n][];
        for (int i = 0; i < n; i++) g[i] = in.next().toCharArray();
        // A quarter turn sends (i, j) to (j, n - 1 - i): the squares fall into groups of 4.
        // Repaint the minority of each group. Each group is counted from all 4 of its squares.
        long total = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                int ones = (g[i][j] == '1' ? 1 : 0) + (g[j][n - 1 - i] == '1' ? 1 : 0)
                        + (g[n - 1 - i][n - 1 - j] == '1' ? 1 : 0) + (g[n - 1 - j][i] == '1' ? 1 : 0);
                total += Math.min(ones, 4 - ones);  // viz: cell
            }
        System.out.println(total / 4);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
