import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    static final int LOG = 15;
    static int[][] up, cost, times;
    static int top, seen;

    static void add(int c, int k) {
        if (c > top) {
            top = c;
            seen = k;
        } else if (c == top) {
            seen += k;
        }
    }

    static void jump(int level, int node) {
        add(cost[level][node], times[level][node]);
    }

    // roads are {u, v, c} in input order; queries are {a, b}. Return {cost, count} for each query.
    static int[][] routeWorst(int n, int[][] roads, int[][] queries) {
        Arrays.sort(roads, (a, b) -> Integer.compare(a[2], b[2]));
        int[] group = new int[n + 1];
        for (int i = 1; i <= n; i++) group[i] = i;
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            int x = find(group, r[0]), y = find(group, r[1]);
            if (x != y) {
                group[x] = y;
                adj.get(r[0]).add(new int[] {r[1], r[2]});
                adj.get(r[1]).add(new int[] {r[0], r[2]});
            }
        }
        int[] depth = new int[n + 1];
        up = new int[LOG][n + 1];
        cost = new int[LOG][n + 1];
        times = new int[LOG][n + 1];
        Arrays.fill(up[0], 1);
        int[] stack = new int[n + 1];
        int size = 0;
        stack[size++] = 1;
        while (size > 0) {
            int at = stack[--size];
            for (int[] e : adj.get(at)) {
                if (at != 1 && e[0] == up[0][at]) continue;
                depth[e[0]] = depth[at] + 1;
                up[0][e[0]] = at;
                cost[0][e[0]] = e[1];
                times[0][e[0]] = 1;
                stack[size++] = e[0];
            }
        }
        for (int k = 1; k < LOG; k++)
            for (int i = 0; i <= n; i++) {
                int mid = up[k - 1][i];
                up[k][i] = up[k - 1][mid];
                top = cost[k - 1][i];
                seen = times[k - 1][i];
                jump(k - 1, mid);
                cost[k][i] = top;
                times[k][i] = seen;
            }
        int[][] answers = new int[queries.length][];
        for (int i = 0; i < queries.length; i++) {
            int a = queries[i][0], b = queries[i][1];
            top = 0;
            seen = 0;
            if (depth[a] < depth[b]) {
                int t = a;
                a = b;
                b = t;
            }
            for (int k = LOG - 1; k >= 0; k--)
                if (((depth[a] - depth[b]) >> k & 1) == 1) {
                    jump(k, a);
                    a = up[k][a];
                }
            if (a != b) {
                for (int k = LOG - 1; k >= 0; k--)
                    if (up[k][a] != up[k][b]) {
                        jump(k, a);
                        jump(k, b);
                        a = up[k][a];
                        b = up[k][b];
                    }
                jump(0, a);
                jump(0, b);
            }
            answers[i] = new int[] {top, seen};  // viz: query
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] p : routeWorst(n, roads, queries)) out.append(p[0]).append(' ').append(p[1]).append('\n');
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
