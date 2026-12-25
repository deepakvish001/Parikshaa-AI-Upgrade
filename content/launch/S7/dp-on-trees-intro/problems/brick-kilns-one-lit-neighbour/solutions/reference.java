import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for i = 2..n, bricks[i] for i = 1..n.
    static long mostBricks(int n, int[] parent, int[] bricks) {
        long[] off = new long[n + 1];
        long[] alone = new long[n + 1];
        long[] pair = new long[n + 1];
        for (int v = 1; v <= n; v++) {
            alone[v] = bricks[v];
            pair[v] = -1000000000000L;
        }
        for (int v = n; v >= 2; v--) {
            int p = parent[v];
            off[p] += Math.max(off[v], Math.max(alone[v], pair[v]));
            pair[p] = Math.max(pair[p] + off[v], alone[p] + alone[v]);  // viz: merge
            alone[p] += off[v];
        }
        return Math.max(off[1], Math.max(alone[1], pair[1]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] bricks = new int[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) bricks[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(mostBricks(n, parent, bricks));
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
