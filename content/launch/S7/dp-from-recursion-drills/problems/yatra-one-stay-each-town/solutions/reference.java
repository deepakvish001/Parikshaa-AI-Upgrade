import java.io.*;
import java.util.*;

public class Main {
    // each town: {cost1, comfort1, cost2, comfort2, cost3, comfort3}
    static int bestTrip(int budget, int[][] towns) {
        int[] dp = new int[budget + 1];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int[] town : towns) {
            int[] nxt = new int[budget + 1];
            Arrays.fill(nxt, -1);
            for (int k = 0; k < 3; k++) {
                int cost = town[2 * k], comfort = town[2 * k + 1];
                for (int s = cost; s <= budget; s++) {  // viz: stay
                    if (dp[s - cost] >= 0) nxt[s] = Math.max(nxt[s], dp[s - cost] + comfort);
                }
            }
            dp = nxt;
        }
        int best = -1;
        for (int v : dp) best = Math.max(best, v);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), budget = in.nextInt();
        int[][] towns = new int[n][6];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 6; j++) towns[i][j] = in.nextInt();
        System.out.println(bestTrip(budget, towns));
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
