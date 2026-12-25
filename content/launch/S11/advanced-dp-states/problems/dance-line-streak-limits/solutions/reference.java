import java.io.*;
import java.util.*;

public class Main {
    static int countLines(int n, int a, int b) {
        final int MOD = 1000000007;
        if (n == 1) return 1;
        int[][] up = new int[a][n], down = new int[b][n], nu = new int[a][n], nd = new int[b][n];
        up[0][1] = 1;
        down[0][0] = 1;
        for (int size = 3; size <= n; size++) {
            int old = size - 1;
            for (int k = 0; k < a; k++) {
                int run = 0;
                for (int s = 0; s < size; s++) {
                    nu[k][s] = run;  // viz: rise
                    if (s == old) break;
                    if (k > 0) run = (run + up[k - 1][s]) % MOD;
                    else for (int j = 0; j < b; j++) run = (run + down[j][s]) % MOD;
                }
            }
            for (int k = 0; k < b; k++) {
                int run = 0;
                for (int s = old; s >= 0; s--) {
                    if (s < old) {
                        if (k > 0) run = (run + down[k - 1][s]) % MOD;
                        else for (int j = 0; j < a; j++) run = (run + up[j][s]) % MOD;
                    }
                    nd[k][s] = run;  // viz: fall
                }
            }
            int[][] t = up; up = nu; nu = t;
            t = down; down = nd; nd = t;
        }
        int total = 0;
        for (int[] row : up) for (int x : row) total = (total + x) % MOD;
        for (int[] row : down) for (int x : row) total = (total + x) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        System.out.println(countLines(n, a, b));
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
