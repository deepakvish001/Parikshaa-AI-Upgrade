import java.io.*;
import java.util.*;

public class Main {
    // A row reads the same both ways when every box j matches its mirror box m - 1 - j.
    static int countSameRows(int[][] g, int n, int m) {
        int count = 0;
        for (int r = 0; r < n; r++) {
            boolean same = true;
            for (int j = 0; j < m / 2; j++) {
                if (g[r][j] != g[r][m - 1 - j]) {  // viz: pair
                    same = false;
                    break;
                }
            }
            if (same) {
                count++;  // viz: count
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        System.out.println(countSameRows(g, n, m));
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
