import java.io.*;
import java.util.*;

public class Main {
    static int[] bestRoute(int[][] fee, int k) {
        int m = fee[0].length;
        int inf = 2000000000;
        int[][] table = new int[m][k];
        for (int[] cell : table)
            for (int i = 0; i < k; i++) cell[i] = inf;
        for (int r = 0; r < fee.length; r++) {
            for (int c = 0; c < m; c++) {
                int[] here = new int[k];
                for (int i = 0; i < k; i++) here[i] = inf;
                if (r == 0 && c == 0) here[fee[0][0] % k] = fee[0][0];
                for (int left = 0; left < k; left++) {
                    int best = table[c][left];
                    if (c > 0) best = Math.min(best, table[c - 1][left]);
                    if (best < inf) {
                        int bill = best + fee[r][c];
                        here[bill % k] = Math.min(here[bill % k], bill);
                    }
                }
                table[c] = here;  // viz: stop
            }
        }
        for (int waste = 0; waste < k; waste++) {
            int bill = table[m - 1][(k - waste) % k];
            if (bill < inf) return new int[] {waste, bill};
        }
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        int[][] fee = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) fee[i][j] = in.nextInt();
        int[] answer = bestRoute(fee, k);
        System.out.println(answer[0] + " " + answer[1]);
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
