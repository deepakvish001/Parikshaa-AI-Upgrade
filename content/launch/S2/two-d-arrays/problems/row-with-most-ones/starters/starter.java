import java.io.*;
import java.util.*;

public class Main {
    // Every row of g is some 0s followed by some 1s. Return the row number (counting from 1)
    // with the most 1s; on a tie the first such row; -1 if the grid has no 1 at all.
    static int rowWithMostOnes(int[][] g) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            int[][] g = new int[n][m];
            for (int i = 0; i < n; i++)
                for (int c = 0; c < m; c++) g[i][c] = in.nextInt();
            out.append(rowWithMostOnes(g)).append('\n');
        }
        System.out.print(out);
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
