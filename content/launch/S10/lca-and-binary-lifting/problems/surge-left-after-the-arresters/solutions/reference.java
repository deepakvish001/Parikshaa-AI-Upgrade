import java.io.*;
import java.util.*;

public class Main {
    // rating[i] is the arrester on pole i. Each strike is {u, w}. Return one number per strike.
    static int[] surgeLeft(int n, int[] parent, int[] rating, int[][] strikes) {
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] up = new int[levels][n + 1];
        int[][] low = new int[levels][n + 1];
        for (int i = 1; i <= n; i++) {
            up[0][i] = i == 1 ? 0 : parent[i];
            low[0][i] = rating[i];
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) {
                up[k][i] = up[k - 1][up[k - 1][i]];
                low[k][i] = Math.min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
            }
        int[] answers = new int[strikes.length];
        for (int t = 0; t < strikes.length; t++) {
            int x = strikes[t][0], w = strikes[t][1];
            while (w > 0) {
                for (int k = levels - 1; k >= 0; k--)
                    if (low[k][x] > w) x = up[k][x];
                if (x == 0) break;
                w %= rating[x];  // viz: act
                x = up[0][x];
            }
            answers[t] = w;  // viz: end
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] rating = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) rating[i] = in.nextInt();
        int[][] strikes = new int[q][2];
        for (int[] strike : strikes) {
            strike[0] = in.nextInt();
            strike[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int left : surgeLeft(n, parent, rating, strikes)) out.append(left).append('\n');
        System.out.print(out);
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
