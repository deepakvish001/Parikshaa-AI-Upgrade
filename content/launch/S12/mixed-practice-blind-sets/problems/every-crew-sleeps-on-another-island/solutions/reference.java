import java.io.*;
import java.util.*;

public class Main {
    // channels[i] = {u, v, w}. Return the smallest total fuel.
    static long minFuel(int n, int[][] channels) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], len = new int[2 * n];
        Arrays.fill(head, -1);
        int e = 0;
        for (int[] c : channels)
            for (int s = 0; s < 2; s++) {
                to[e] = c[1 - s];
                len[e] = c[2];
                next[e] = head[c[s]];
                head[c[s]] = e++;
            }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < n; i++) {
            int x = order[i];
            for (int k = head[x]; k >= 0; k = next[k])
                if (to[k] != parent[x]) {
                    parent[to[k]] = x;
                    order[size++] = to[k];
                }
        }
        long big = 1000000000000000000L;
        long[] done = new long[n + 1], openCost = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int x = order[i];
            long total = 0, loose = 0, extra = big;
            for (int k = head[x]; k >= 0; k = next[k]) {
                int y = to[k];
                if (y == parent[x]) continue;
                long skip = done[y];
                long take = len[k] + Math.min(done[y], openCost[y]);
                total += Math.min(skip, take);
                extra = Math.min(extra, take - skip);
                loose = Math.min(big, loose + skip);
            }
            done[x] = total + Math.max(extra, 0L);  // viz: up
            openCost[x] = loose;
        }
        return 2 * done[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] channels = new int[n - 1][3];
        for (int[] c : channels)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        System.out.println(minFuel(n, channels));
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
