import java.io.*;
import java.util.*;

public class Main {
    // parent[v] for v = 2..n. Return one count for every query {x, y}.
    static int[] districtRopeways(int n, int[] parent, int[][] ropeways, int[][] queries) {
        List<List<Integer>> children = new ArrayList<>(), points = new ArrayList<>();
        List<List<int[]>> events = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            children.add(new ArrayList<>());
            points.add(new ArrayList<>());
            events.add(new ArrayList<>());
        }
        for (int v = 2; v <= n; v++) children.get(parent[v]).add(v);
        int[] tin = new int[n + 1], sz = new int[n + 1], order = new int[n], st = new int[n + 1];
        int depth = 0, seen = 0;
        st[depth++] = 1;
        while (depth > 0) {
            int u = st[--depth];
            order[seen++] = u;
            tin[u] = seen;
            for (int c : children.get(u)) st[depth++] = c;
        }
        Arrays.fill(sz, 1);
        for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
        for (int[] r : ropeways) {
            points.get(tin[r[0]]).add(tin[r[1]]);
            points.get(tin[r[1]]).add(tin[r[0]]);
        }
        for (int j = 0; j < queries.length; j++) {
            int x = queries[j][0], y = queries[j][1];
            int xl = tin[x], xr = tin[x] + sz[x] - 1;
            int yl = tin[y], yr = tin[y] + sz[y] - 1;
            int[][] first = {{xl, xr}};
            int lo = yl, hi = yr;
            if (xl <= yl && yr <= xr) {
                first = new int[][] {{xl, yl - 1}, {yr + 1, xr}};
            } else if (yl <= xl && xr <= yr) {
                first = new int[][] {{yl, xl - 1}, {xr + 1, yr}};
                lo = xl;
                hi = xr;
            }
            for (int[] f : first) {
                if (f[0] <= f[1]) {
                    events.get(f[1]).add(new int[] {j, 1, lo, hi});
                    events.get(f[0] - 1).add(new int[] {j, -1, lo, hi});
                }
            }
        }
        int[] tree = new int[n + 1], answer = new int[queries.length];
        for (int row = 0; row <= n; row++) {
            for (int other : points.get(row))
                for (int i = other; i <= n; i += i & -i) tree[i]++;
            for (int[] e : events.get(row)) {
                answer[e[0]] += e[1] * (below(tree, e[3]) - below(tree, e[2] - 1));  // viz: corner
            }
        }
        return answer;
    }

    static int below(int[] tree, int i) {
        int total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 2; v <= n; v++) parent[v] = in.nextInt();
        int[][] ropeways = new int[m][2], queries = new int[q][2];
        for (int[] r : ropeways) { r[0] = in.nextInt(); r[1] = in.nextInt(); }
        for (int[] r : queries) { r[0] = in.nextInt(); r[1] = in.nextInt(); }
        StringBuilder sb = new StringBuilder();
        for (int x : districtRopeways(n, parent, ropeways, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
