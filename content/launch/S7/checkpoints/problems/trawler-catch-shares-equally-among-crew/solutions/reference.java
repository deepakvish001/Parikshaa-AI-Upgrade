import java.io.*;
import java.util.*;

public class Main {
    static long fairRoutes(int r, int c, int k, int[][] fish) {
        final long mod = 1000000007L;
        long[][] row = new long[c][k];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                long[] cur = new long[k];
                int add = fish[i][j] % k;
                if (i == 0 && j == 0) cur[add] = 1;
                else {
                    for (int m = 0; m < k; m++) {
                        long v = i > 0 ? row[j][m] : 0;
                        if (j > 0) v += row[j - 1][m];
                        cur[(m + add) % k] = v % mod;
                    }
                }
                row[j] = cur;  // viz: square
            }
        }
        return row[c - 1][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[][] fish = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) fish[i][j] = in.nextInt();
        System.out.println(fairRoutes(r, c, k, fish));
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
