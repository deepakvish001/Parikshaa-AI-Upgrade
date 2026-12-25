import java.io.*;
import java.util.*;

public class Main {
    static int cheapestKit(int k, int[] price, int[] covers) {
        int INF = 1000000000;
        int[] dp = new int[1 << k];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int mask = 0; mask < (1 << k); mask++) {
            if (dp[mask] == INF) continue;
            for (int i = 0; i < price.length; i++) {
                if ((covers[i] & ~mask) == 0) continue;
                int nxt = mask | covers[i];  // viz: add
                dp[nxt] = Math.min(dp[nxt], dp[mask] + price[i]);
            }
        }
        return dp[(1 << k) - 1] < INF ? dp[(1 << k) - 1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        int[] price = new int[m];
        int[] covers = new int[m];
        for (int i = 0; i < m; i++) {
            price[i] = in.nextInt();
            int c = in.nextInt();
            while (c-- > 0) covers[i] |= 1 << (in.nextInt() - 1);
        }
        System.out.println(cheapestKit(k, price, covers));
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
