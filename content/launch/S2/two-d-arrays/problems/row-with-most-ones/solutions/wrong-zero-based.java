import java.io.*;
import java.util.*;

public class Main {
    // Wrong: returns the 0-based row index i instead of the bench number i + 1.
    static int rowWithMostOnes(int[][] g) {
        int best = -1, bestCount = 0;
        for (int i = 0; i < g.length; i++) {
            int ones = 0;
            for (int x : g[i]) ones += x;
            if (ones > bestCount) {
                bestCount = ones;
                best = i;
            }
        }
        return best;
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
