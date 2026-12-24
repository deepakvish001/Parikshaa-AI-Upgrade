import java.io.*;
import java.util.*;

public class Main {
    static int leastMinutes(int n, int a, int b, int c) {
        int[] cost = new int[n + 1];
        for (int x = 2; x <= n; x++) {
            int best = cost[x - 1] + a;
            if (x % 2 == 0) best = Math.min(best, cost[x / 2] + b);
            if (x % 3 == 0) best = Math.min(best, cost[x / 3] + c);
            cost[x] = best;  // viz: count
        }
        return cost[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        System.out.println(leastMinutes(n, a, b, c));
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
