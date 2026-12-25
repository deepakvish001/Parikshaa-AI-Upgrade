import java.io.*;
import java.util.*;

public class Main {
    // gas is indexed 1..n. Return the smallest total cost.
    static long cheapestClearing(int n, int k, long setup, int[] price, int[] gas) {
        long[] cost = new long[n + 1];
        int[] seen = new int[k], recent = new int[k], order = new int[k];
        for (int g = 0; g < k; g++) recent[g] = g;
        int[][] wait = new int[k + 1][n];
        int[] head = new int[k + 1], tail = new int[k + 1];
        for (int i = 1; i <= n; i++) {
            int now = gas[i], used = 0;
            for (int g : recent) if ((now >> g & 1) == 1) { order[used++] = g; seen[g] = i; }
            for (int g : recent) if ((now >> g & 1) == 0) order[used++] = g;
            int[] t = order;
            order = recent;
            recent = t;
            long best = Long.MAX_VALUE;
            for (int f = 0; f <= k; f++) {
                long rate = price[f];
                int[] q = wait[f];
                long key = cost[i - 1] - rate * (i - 1);
                while (tail[f] > head[f] && cost[q[tail[f] - 1]] - rate * q[tail[f] - 1] >= key) tail[f]--;
                q[tail[f]++] = i - 1;
                int left = f < k ? seen[recent[f]] : 0;
                while (head[f] < tail[f] && q[head[f]] < left) head[f]++;
                if (head[f] == tail[f]) continue;
                int j = q[head[f]];
                best = Math.min(best, (int) (cost[j] + rate * (i - j)));
            }
            cost[i] = best + setup;  // viz: close
        }
        return cost[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long setup = in.nextLong();
        int[] price = new int[k + 1], gas = new int[n + 1];
        for (int f = 0; f <= k; f++) price[f] = in.nextInt();
        for (int i = 1; i <= n; i++) gas[i] = in.nextInt();
        System.out.println(cheapestClearing(n, k, setup, price, gas));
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
