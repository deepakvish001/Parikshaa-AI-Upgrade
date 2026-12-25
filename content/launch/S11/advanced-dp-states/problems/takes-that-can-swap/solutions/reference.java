import java.io.*;
import java.util.*;

public class Main {
    static int countFilms(int m, int length, int[][] shared) {
        final int MOD = 1000000007;
        int[] open = new int[m];
        for (int c = 0; c < m; c++) open[c] = ((1 << m) - 1) ^ (1 << c);
        for (int[] pair : shared) {
            open[pair[0] - 1] &= ~(1 << (pair[1] - 1));
            open[pair[1] - 1] &= ~(1 << (pair[0] - 1));
        }
        int[] dp = new int[1 << m], nx = new int[1 << m];
        dp[0] = 1;
        for (int step = 0; step < length; step++) {
            Arrays.fill(nx, 0);
            for (int banned = 0; banned < (1 << m); banned++) {
                if (dp[banned] == 0) continue;
                for (int c = 0; c < m; c++) {
                    if ((banned >> c & 1) != 0) continue;
                    int after = (banned | ((1 << c) - 1)) & open[c];
                    nx[after] = (nx[after] + dp[banned]) % MOD;  // viz: add
                }
            }
            int[] t = dp; dp = nx; nx = t;
        }
        int total = 0;
        for (int x : dp) total = (total + x) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), length = in.nextInt(), p = in.nextInt();
        int[][] shared = new int[p][2];
        for (int i = 0; i < p; i++) {
            shared[i][0] = in.nextInt();
            shared[i][1] = in.nextInt();
        }
        System.out.println(countFilms(m, length, shared));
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
