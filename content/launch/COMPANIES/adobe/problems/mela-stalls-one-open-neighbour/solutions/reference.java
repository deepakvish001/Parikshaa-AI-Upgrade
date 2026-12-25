import java.io.*;
import java.util.*;

public class Main {
    // lanes[i] is {u, v, cost}. Return the largest profit.
    static long bestProfit(int n, long[] worth, int[][] lanes) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], price = new int[2 * n];
        int used = 1;
        for (int[] l : lanes) {
            for (int side = 0; side < 2; side++) {
                int from = l[side];
                to[used] = l[1 - side];
                price[used] = l[2];
                next[used] = head[from];
                head[from] = used++;
            }
        }
        int[] up = new int[n + 1], pay = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int node = order[i];
            for (int e = head[node]; e > 0; e = next[e]) {
                if (to[e] == up[node]) continue;
                up[to[e]] = node;
                pay[to[e]] = price[e];
                order[size++] = to[e];
            }
        }
        long[] closed = new long[n + 1], alone = new long[n + 1], gain = new long[n + 1];
        for (int i = 1; i <= n; i++) alone[i] = worth[i - 1];
        for (int i = n - 1; i >= 1; i--) {
            int child = order[i], node = up[child];
            closed[node] += Math.max(closed[child], alone[child] + gain[child]);
            gain[node] = Math.max(gain[node], alone[child] - pay[child] - closed[child]);
            alone[node] += closed[child];  // viz: join
        }
        return Math.max(closed[1], alone[1] + gain[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] worth = new long[n];
        for (int i = 0; i < n; i++) worth[i] = in.nextLong();
        int[][] lanes = new int[n - 1][3];
        for (int[] l : lanes) for (int k = 0; k < 3; k++) l[k] = in.nextInt();
        System.out.println(bestProfit(n, worth, lanes));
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
