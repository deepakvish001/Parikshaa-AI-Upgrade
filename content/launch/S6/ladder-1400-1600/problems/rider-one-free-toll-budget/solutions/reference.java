import java.io.*;
import java.util.*;

public class Main {
    // parent[i], toll[i] are for spots 2..n. Return the smallest budget.
    static long smallestBudget(int n, int k, int[] parent, int[] toll) {
        long[] total = new long[n + 1];
        long[] cost = new long[n + 1];
        int[] biggest = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            total[i] = total[p] + toll[i];
            biggest[i] = Math.max(biggest[p], toll[i]);
            cost[i] = total[i] - biggest[i];  // viz: trip
        }
        java.util.Arrays.sort(cost, 1, n + 1);
        return cost[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] parent = new int[n + 1];
        int[] toll = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            toll[i] = in.nextInt();
        }
        System.out.println(smallestBudget(n, k, parent, toll));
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
