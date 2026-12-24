import java.io.*;
import java.util.*;

public class Main {
    static int countWays(String[] grid) {
        int m = grid[0].length();
        int[] ways = new int[m];
        ways[0] = 1;
        for (String row : grid) {
            for (int c = 0; c < m; c++) {
                if (row.charAt(c) == '#') {
                    ways[c] = 0;  // viz: block
                } else if (c > 0) {
                    ways[c] = (ways[c] + ways[c - 1]) % 1000000007;  // viz: add
                }
            }
        }
        return ways[m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] grid = new String[n];
        for (int i = 0; i < n; i++) grid[i] = in.next();
        System.out.println(countWays(grid));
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
