import java.io.*;
import java.util.*;

public class Main {
    // fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0.
    static long cheapestTrip(int n, int a, int b, int[] fee) {
        long big = 1000000000000000000L;
        long[] cost = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            cost[i] = big;
            long best = big;
            if (i >= a) best = cost[i - a];
            if (i >= b) best = Math.min(best, cost[i - b]);
            if (best < big) cost[i] = best + fee[i];  // viz: stop
        }
        return cost[n] < big ? cost[n] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        int[] fee = new int[n + 1];
        for (int i = 1; i <= n; i++) fee[i] = in.nextInt();
        System.out.println(cheapestTrip(n, a, b, fee));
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
