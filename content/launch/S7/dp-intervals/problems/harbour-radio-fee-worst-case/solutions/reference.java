import java.io.*;
import java.util.*;

public class Main {
    static int worstFee(int[] f) {
        int n = f.length;
        int[][] cost = new int[n + 2][n + 2];
        for (int i = n; i >= 1; i--) {
            for (int j = i; j <= n; j++) {
                int low = Integer.MAX_VALUE;
                for (int k = i; k <= j; k++) low = Math.min(low, f[k - 1] + Math.max(cost[i][k - 1], cost[k + 1][j]));
                cost[i][j] = low;  // viz: range
            }
        }
        return cost[1][n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] f = new int[n];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        System.out.println(worstFee(f));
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
