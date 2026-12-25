import java.io.*;
import java.util.*;

public class Main {
    static class Flow {
        int[] first, next, to;
        long[] cap;
        int used = 0;

        Flow(int n, int edges) {
            first = new int[n];
            Arrays.fill(first, -1);
            next = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            next[used] = first[u];
            first[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        long run(int s, int t) {
            int n = first.length;
            int[] level = new int[n], line = new int[n], path = new int[n];
            long total = 0;
            while (true) {
                Arrays.fill(level, -1);
                level[s] = 0;
                line[0] = s;
                int tail = 1;
                for (int i = 0; i < tail && level[t] < 0; i++) {
                    int u = line[i];
                    for (int e = first[u]; e != -1; e = next[e]) {
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[u] + 1;
                            line[tail++] = to[e];
                        }
                    }
                }
                if (level[t] < 0) return total;
                int[] at = first.clone();
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long push = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) push = Math.min(push, cap[path[i]]);
                        total += push;
                        int cut = 0;
                        for (int i = len - 1; i >= 0; i--) {
                            cap[path[i]] -= push;
                            cap[path[i] ^ 1] += push;
                            if (cap[path[i]] == 0) cut = i;
                        }
                        u = to[path[cut] ^ 1];
                        len = cut;
                        continue;
                    }
                    int e = at[u];
                    while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = next[e];
                    at[u] = e;
                    if (e != -1) {
                        path[len++] = e;
                        u = to[e];
                    } else if (len == 0) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                    }
                }
            }
        }
    }

    // The node of "signal i turns green at second k or later".
    static int node(int n, int K, int i, int k) {
        if (k <= 0) return 0;
        if (k > K) return n * K + 1;
        return (i - 1) * K + k;
    }

    // cost[i][x] for i = 1..n, x = 0..K; each link is {i, j, d, w}. Return the smallest sum.
    static long cheapestTiming(int n, int K, int[][] cost, int[][] links) {
        final long INF = 100000000000000L;
        Flow flow = new Flow(n * K + 2, n * (K + 1) + 2 * K * links.length);
        for (int i = 1; i <= n; i++) {
            for (int x = 0; x <= K; x++) {
                long back = x > 0 && x < K ? INF : 0;
                flow.add(node(n, K, i, x), node(n, K, i, x + 1), cost[i][x], back);
            }
        }
        for (int[] link : links) {
            int i = link[0], j = link[1], d = link[2], w = link[3];
            for (int y = Math.max(1, d + 1); y <= K; y++) {
                flow.add(node(n, K, j, y), node(n, K, i, y - d), w, 0);  // viz: late
            }
        }
        return flow.run(0, n * K + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), K = in.nextInt();
        int[][] cost = new int[n + 1][K + 1], links = new int[m][4];
        for (int i = 1; i <= n; i++) for (int x = 0; x <= K; x++) cost[i][x] = in.nextInt();
        for (int[] link : links) for (int k = 0; k < 4; k++) link[k] = in.nextInt();
        System.out.println(cheapestTiming(n, K, cost, links));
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
