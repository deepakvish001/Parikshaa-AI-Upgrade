import java.io.*;
import java.util.*;

public class Main {
    static long bestBatch(int n, int[] parent, long[] w) {
        long[] out = new long[n + 1], alone = new long[n + 1], gain = new long[n + 1], pair = new long[n + 1];
        Arrays.fill(gain, Long.MIN_VALUE);
        for (int i = 1; i <= n; i++) alone[i] = w[i];
        for (int v = n; v >= 1; v--) {
            if (gain[v] != Long.MIN_VALUE) pair[v] = alone[v] + gain[v];
            long best = Math.max(out[v], Math.max(alone[v], pair[v]));  // viz: done
            if (v > 1) {
                int p = parent[v];
                out[p] += best;
                alone[p] += out[v];                                     // viz: up
                gain[p] = Math.max(gain[p], alone[v] - out[v]);
            }
        }
        return Math.max(out[1], Math.max(alone[1], pair[1]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] w = new long[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextLong();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(bestBatch(n, parent, w));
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
