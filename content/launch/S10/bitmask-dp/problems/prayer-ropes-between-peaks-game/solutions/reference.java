import java.io.*;
import java.util.*;

public class Main {
    // value[i] is for peak i + 1, ropes[k] = {u, v}. Return the margin.
    static long bestMargin(long[] value, int[][] ropes) {
        int n = value.length, m = ropes.length;
        int[] around = new int[n];
        for (int i = 0; i < m; i++) {
            around[ropes[i][0] - 1] |= 1 << i;
            around[ropes[i][1] - 1] |= 1 << i;
        }
        long[] best = new long[1 << m];
        for (int mask = (1 << m) - 2; mask >= 0; mask--) {
            long top = Long.MIN_VALUE;
            for (int i = 0; i < m; i++) {
                if ((mask >> i & 1) != 0) continue;
                int after = mask | 1 << i;
                int u = ropes[i][0] - 1, v = ropes[i][1] - 1;
                long gain = 0;
                if ((after & around[u]) == around[u]) gain = value[u];
                if ((after & around[v]) == around[v]) gain += value[v];
                top = Math.max(top, gain != 0 ? gain + best[after] : -best[after]);
            }
            best[mask] = top;  // viz: set
        }
        return best[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] value = new long[n];
        for (int i = 0; i < n; i++) value[i] = in.nextLong();
        int[][] ropes = new int[m][2];
        for (int[] rope : ropes) {
            rope[0] = in.nextInt();
            rope[1] = in.nextInt();
        }
        System.out.println(bestMargin(value, ropes));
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
