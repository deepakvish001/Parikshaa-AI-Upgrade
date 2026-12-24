import java.io.*;
import java.util.*;

public class Main {
    // parent[i], length[i] for i = 2..n; viewers[i], plot[i] for i = 1..n. Return {village, cost}.
    static long[] cinemaSpot(int n, int[] parent, int[] length, int[] viewers, int[] plot) {
        long[] size = new long[n + 1];
        long[] cost = new long[n + 1];
        for (int v = 1; v <= n; v++) size[v] = viewers[v];
        for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
        for (int v = 2; v <= n; v++) cost[1] += size[v] * length[v];
        for (int v = 2; v <= n; v++) {
            cost[v] = cost[parent[v]] + length[v] * (size[1] - 2 * size[v]);  // viz: move
        }
        int best = 0;
        for (int v = 1; v <= n; v++)
            if (plot[v] == 1 && (best == 0 || cost[v] < cost[best])) best = v;
        return new long[] {best, cost[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] viewers = new int[n + 1];
        int[] plot = new int[n + 1];
        int[] parent = new int[n + 1];
        int[] length = new int[n + 1];
        for (int i = 1; i <= n; i++) viewers[i] = in.nextInt();
        for (int i = 1; i <= n; i++) plot[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        long[] answer = cinemaSpot(n, parent, length, viewers, plot);
        System.out.println(answer[0] + " " + answer[1]);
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
