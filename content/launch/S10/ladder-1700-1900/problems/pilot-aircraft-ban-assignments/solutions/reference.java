import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long[] path(long[] base, int length, int cap) {
        long[] free = new long[cap], used = new long[cap];
        System.arraycopy(base, 0, free, 0, base.length);
        int top = base.length;
        for (int step = 0; step < length; step++) {
            top = Math.min(cap, top + 1);
            for (int j = top - 1; j >= 0; j--) {
                long both = (free[j] + used[j]) % M;
                used[j] = j > 0 ? free[j - 1] : 0;
                free[j] = both;
            }  // viz: edge
        }
        long[] out = new long[top];
        for (int j = 0; j < top; j++) out[j] = (free[j] + used[j]) % M;
        return out;
    }

    static int root(int[] parent, int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    }

    static long countAssignments(int n, int[][] bans) {
        int[] parent = new int[2 * n], edges = new int[2 * n], nodes = new int[2 * n];
        for (int v = 0; v < 2 * n; v++) parent[v] = v;
        for (int[] b : bans) {
            int x = root(parent, b[0] - 1), y = root(parent, n + b[1] - 1);
            parent[x] = y;
        }
        for (int v = 0; v < 2 * n; v++) nodes[root(parent, v)]++;
        for (int[] b : bans) edges[root(parent, b[0] - 1)]++;
        long[] ways = {1};
        for (int r = 0; r < 2 * n; r++) {
            int e = edges[r];
            if (e == 0) continue;
            if (e < nodes[r]) {
                ways = path(ways, e, n + 1);
            } else {
                long[] skip = path(ways, e - 1, n + 1), take = path(ways, e - 3, n + 1);
                ways = new long[Math.min(n + 1, Math.max(skip.length, take.length + 1))];
                for (int j = 0; j < ways.length; j++) {
                    long a = j < skip.length ? skip[j] : 0;
                    long b = j > 0 && j - 1 < take.length ? take[j - 1] : 0;
                    ways[j] = (a + b) % M;
                }
            }
        }
        long[] fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        long total = 0;
        for (int j = 0; j < ways.length; j++) {
            long term = ways[j] * fact[n - j] % M;
            total = (total + (j % 2 == 1 ? M - term : term)) % M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] bans = new int[m][2];
        for (int i = 0; i < m; i++) {
            bans[i][0] = in.nextInt();
            bans[i][1] = in.nextInt();
        }
        System.out.println(countAssignments(n, bans));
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
