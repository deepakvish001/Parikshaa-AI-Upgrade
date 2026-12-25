import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest premium for serving at least goal lakh.
    static long cheapestPremium(int goal, int[] a, int[] t) {
        int n = a.length, sum = 0;
        int[][] stops = new int[n][];
        for (int i = 0; i < n; i++) {
            stops[i] = new int[] {a[i], t[i]};
            sum += a[i];
        }
        Arrays.sort(stops, (x, y) -> Integer.compare(x[0] * y[1], y[0] * x[1]));
        long[] cost = new long[sum + 1];
        Arrays.fill(cost, 1L << 60);
        cost[0] = 0;
        int total = 0;
        for (int[] s : stops) {
            int money = s[0], minutes = s[1];
            total += money;
            for (int m = total; m >= money; m--)
                cost[m] = Math.min(cost[m], cost[m - money] + (long) minutes * m);  // viz: add
        }
        long best = 1L << 60;
        for (int m = goal; m <= sum; m++) best = Math.min(best, cost[m]);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), goal = in.nextInt();
        int[] a = new int[n], t = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        System.out.println(cheapestPremium(goal, a, t));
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
