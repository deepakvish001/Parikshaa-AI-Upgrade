import java.io.*;
import java.util.*;

public class Main {
    // links holds {u, v, d}, queries holds {u, v, k}. Return one range for each question.
    static int[] smallestRange(int n, int[] radar, int[][] links, int[][] queries) {
        int far = Integer.MAX_VALUE;
        int[] par = new int[n + 1], when = new int[n + 1], size = new int[n + 1], len = new int[n + 1];
        int[][] times = new int[n + 1][2], counts = new int[n + 1][2];
        for (int i = 1; i <= n; i++) {
            par[i] = i;
            when[i] = far;
            size[i] = 1;
            len[i] = 1;
            counts[i][0] = radar[i - 1];
        }
        Arrays.sort(links, (a, b) -> Integer.compare(a[2], b[2]));
        for (int[] e : links) {
            int u = e[0], v = e[1];
            while (par[u] != u) u = par[u];
            while (par[v] != v) v = par[v];
            if (u == v) continue;
            if (size[u] < size[v]) {
                int t = u;
                u = v;
                v = t;
            }
            par[v] = u;
            when[v] = e[2];
            size[u] += size[v];
            if (len[u] == times[u].length) {
                times[u] = Arrays.copyOf(times[u], 2 * len[u]);
                counts[u] = Arrays.copyOf(counts[u], 2 * len[u]);
            }
            times[u][len[u]] = e[2];
            counts[u][len[u]] = counts[u][len[u] - 1] + counts[v][len[v] - 1];
            len[u]++;
        }
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int x = queries[i][0], y = queries[i][1], k = queries[i][2], low = 0, result = -1;
            while (x != y) {
                if (when[x] > when[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                if (when[x] == far) {
                    low = -1;
                    break;
                }
                low = Math.max(low, when[x]);
                x = par[x];
            }
            while (low >= 0) {
                if (counts[x][len[x] - 1] >= k) {
                    int lo = 0, hi = len[x] - 1;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        if (counts[x][mid] < k) lo = mid + 1;
                        else hi = mid;
                    }
                    result = Math.max(low, times[x][lo]);
                    break;
                }
                if (when[x] == far) break;
                low = Math.max(low, when[x]);
                x = par[x];
            }
            answers[i] = result;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] radar = new int[n];
        for (int i = 0; i < n; i++) radar[i] = in.nextInt();
        int[][] links = new int[m][3], queries = new int[q][3];
        for (int[] e : links)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        for (int[] e : queries)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : smallestRange(n, radar, links, queries)) out.append(x).append('\n');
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
