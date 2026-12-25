import java.io.*;
import java.util.*;

public class Main {
    static long cheapestWithPass(int[][] toll) {
        int m = toll[0].length;
        long inf = 1000000000000L;
        long[] keep = new long[m];
        long[] used = new long[m];
        for (int c = 0; c < m; c++) {
            keep[c] = inf;
            used[c] = inf;
        }
        for (int r = 0; r < toll.length; r++) {
            for (int c = 0; c < m; c++) {
                long a = keep[c], b = used[c];
                if (c > 0) {
                    a = Math.min(a, keep[c - 1]);
                    b = Math.min(b, used[c - 1]);
                }
                if (r == 0 && c == 0) a = 0;
                keep[c] = a + toll[r][c];
                used[c] = Math.min(b + toll[r][c], a);  // viz: town
            }
        }
        return used[m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] toll = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) toll[i][j] = in.nextInt();
        System.out.println(cheapestWithPass(toll));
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
