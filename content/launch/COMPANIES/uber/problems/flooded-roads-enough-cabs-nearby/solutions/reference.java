import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, sz, joined, len;
    static int[][] times, sums;

    static void add(int x, int t, int s) {
        if (len[x] == sums[x].length) {
            sums[x] = java.util.Arrays.copyOf(sums[x], 2 * len[x]);
            times[x] = java.util.Arrays.copyOf(times[x], 2 * len[x]);
        }
        times[x][len[x]] = t;
        sums[x][len[x]++] = s;
    }

    static void join(int a, int b, int t) {
        while (parent[a] != 0) a = parent[a];
        while (parent[b] != 0) b = parent[b];
        if (a == b) return;
        if (sz[a] < sz[b]) { int x = a; a = b; b = x; }
        parent[b] = a;
        sz[a] += sz[b];
        int total = sums[a][len[a] - 1] + sums[b][len[b] - 1];  // viz: join
        joined[b] = len[a];
        add(a, t, total);
    }

    // drivers[1..n], roads[i] = {a, b}, closed = road numbers (1-based) in flood order, queries[i] = {u, k}.
    static int[] lastSafe(int n, int[] drivers, int[][] roads, int[] closed, int[][] queries) {
        int d = closed.length;
        parent = new int[n + 1];
        sz = new int[n + 1];
        joined = new int[n + 1];
        len = new int[n + 1];
        times = new int[n + 1][1];
        sums = new int[n + 1][1];
        for (int i = 1; i <= n; i++) {
            sz[i] = 1;
            add(i, d, drivers[i]);
        }
        boolean[] flooded = new boolean[roads.length];
        for (int r : closed) flooded[r - 1] = true;
        for (int i = 0; i < roads.length; i++)
            if (!flooded[i]) join(roads[i][0], roads[i][1], d);
        for (int t = d - 1; t >= 0; t--) join(roads[closed[t] - 1][0], roads[closed[t] - 1][1], t);
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int u = queries[i][0], k = queries[i][1], start = 0, result = -1;
            while (u != 0) {
                int lo = start, hi = len[u];
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (sums[u][mid] >= k) hi = mid;
                    else lo = mid + 1;
                }
                if (lo < len[u]) {
                    result = times[u][lo];
                    break;
                }
                start = joined[u];
                u = parent[u];
            }
            answers[i] = result;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt(), q = in.nextInt();
        int[] drivers = new int[n + 1], closed = new int[d];
        int[][] roads = new int[m][2], queries = new int[q][2];
        for (int i = 1; i <= n; i++) drivers[i] = in.nextInt();
        for (int i = 0; i < m; i++) { roads[i][0] = in.nextInt(); roads[i][1] = in.nextInt(); }
        for (int i = 0; i < d; i++) closed[i] = in.nextInt();
        for (int i = 0; i < q; i++) { queries[i][0] = in.nextInt(); queries[i][1] = in.nextInt(); }
        StringBuilder out = new StringBuilder();
        for (int a : lastSafe(n, drivers, roads, closed, queries)) out.append(a).append('\n');
        System.out.print(out);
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
