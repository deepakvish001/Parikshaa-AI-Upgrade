import java.io.*;
import java.util.*;

public class Main {
    // fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0.
    static long cheapestYatra(int[] fee) {
        int n = fee.length - 1;
        long big = 1000000000000000000L;
        long[][] cost = new long[n + 1][3];
        for (int i = 1; i <= n; i++) {
            for (int d = 0; d < 3; d++) {
                int j = i - d - 1;
                cost[i][d] = big;
                if (j >= 0) cost[i][d] = fee[i] + Math.min(cost[j][(d + 1) % 3], cost[j][(d + 2) % 3]);  // viz: halt
            }
        }
        return Math.min(cost[n][0], Math.min(cost[n][1], cost[n][2]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] fee = new int[n + 1];
        for (int i = 1; i <= n; i++) fee[i] = in.nextInt();
        System.out.println(cheapestYatra(fee));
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
