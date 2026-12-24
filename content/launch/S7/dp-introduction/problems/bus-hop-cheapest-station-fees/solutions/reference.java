import java.io.*;
import java.util.*;

public class Main {
    static int cheapestRide(int[] fee) {
        int[] cost = fee.clone();
        int n = cost.length;
        if (n > 1) cost[1] += cost[0];
        for (int i = 2; i < n; i++) {
            cost[i] += Math.min(cost[i - 1], cost[i - 2]);  // viz: stop
        }
        return cost[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] fee = new int[in.nextInt()];
        for (int i = 0; i < fee.length; i++) fee[i] = in.nextInt();
        System.out.println(cheapestRide(fee));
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
