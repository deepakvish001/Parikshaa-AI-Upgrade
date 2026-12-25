import java.io.*;
import java.util.*;

public class Main {
    // parent[i], length[i] and joy[i] are for enclosure i; index 0 is not used.
    static long bestTour(int k, int[] parent, long[] length, long[] joy) {
        int n = joy.length - 1;
        final long none = -1000000000000000000L;
        long[][] best = new long[n + 1][];
        for (int i = 1; i <= n; i++) best[i] = new long[] {none, joy[i]};
        for (int child = n; child >= 2; child--) {
            int up = parent[child];
            long[] a = best[up], b = best[child];
            int size = Math.min(k, a.length + b.length - 2);
            long[] cur = new long[size + 1];
            java.util.Arrays.fill(cur, none);
            for (int i = 0; i < a.length && i <= size; i++) cur[i] = a[i];
            for (int i = 1; i < a.length && i < size; i++)
                for (int j = 1; j < b.length && i + j <= size; j++)
                    cur[i + j] = Math.max(cur[i + j], a[i] + b[j] - 2 * length[child]);
            best[up] = cur;  // viz: merge
            best[child] = null;
        }
        return best[1][k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] joy = new long[n + 1], length = new long[n + 1];
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) joy[i] = in.nextLong();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            length[i] = in.nextLong();
        }
        System.out.println(bestTour(k, parent, length, joy));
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
