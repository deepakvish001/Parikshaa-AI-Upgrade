import java.io.*;
import java.util.*;

public class Main {
    static long leastLabour(int n, int[] len) {
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + len[i];
        long[][] cost = new long[n][n];
        for (int size = 2; size <= n; size++) {
            for (int i = 0; i + size <= n; i++) {
                int j = i + size - 1;
                long best = Long.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    long longer = Math.max(total[k + 1] - total[i], total[j + 1] - total[k + 1]);
                    best = Math.min(best, cost[i][k] + cost[k + 1][j] + longer);
                }
                cost[i][j] = best;  // viz: block
            }
        }
        return cost[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] len = new int[n];
        for (int i = 0; i < n; i++) len[i] = in.nextInt();
        System.out.println(leastLabour(n, len));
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
