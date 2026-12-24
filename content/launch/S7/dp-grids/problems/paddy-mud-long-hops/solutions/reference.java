import java.io.*;
import java.util.*;

public class Main {
    // farm[i] is row i: '.' dry, '#' muddy. Return the number of ways modulo 10^9+7.
    static int countRoutes(String[] farm, int jump) {
        final long mod = 1000000007L;
        int n = farm.length, m = farm[0].length();
        int[][] ways = new int[n][m];
        long[] down = new long[m];
        for (int i = 0; i < n; i++) {
            long side = 0;
            for (int j = 0; j < m; j++) {
                if (j > jump) side -= ways[i][j - jump - 1];
                if (i > jump) down[j] -= ways[i - jump - 1][j];
                if (farm[i].charAt(j) == '.') ways[i][j] = (i == 0 && j == 0) ? 1 : (int) ((side + down[j]) % mod);
                side += ways[i][j];
                down[j] += ways[i][j];  // viz: patch
            }
        }
        return ways[n - 1][m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        int jump = in.nextInt();
        String[] farm = new String[n];
        for (int i = 0; i < n; i++) farm[i] = in.next();
        System.out.println(countRoutes(farm, jump));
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
