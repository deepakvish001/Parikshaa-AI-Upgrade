import java.io.*;
import java.util.*;

public class Main {
    // roads[e] = {u, v}. Return one count for every road.
    static int[] newLifelines(int n, int[][] roads) {
        Random rnd = new Random(987654321L);
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int e = 0; e < m; e++) {
            int u = roads[e][0], v = roads[e][1];
            to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
            to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
        }
        int[] tin = new int[n + 1], parent = new int[n + 1], via = new int[n + 1];
        int[] at = head.clone(), order = new int[n], st = new int[n];
        long[] acc = new long[n + 1], val = new long[m];
        Arrays.fill(via, -1);
        int seen = 0;
        for (int root = 1; root <= n; root++) {
            if (tin[root] != 0) continue;
            order[seen++] = root;
            tin[root] = seen;
            int depth = 0;
            st[depth++] = root;
            while (depth > 0) {
                int u = st[depth - 1];
                int a = at[u];
                if (a < 0) { depth--; continue; }
                at[u] = nxt[a];
                int v = to[a], e = a / 2;
                if (tin[v] == 0) {
                    order[seen++] = v;
                    tin[v] = seen;
                    parent[v] = u;
                    via[v] = e;
                    st[depth++] = v;
                } else if (e != via[u] && tin[v] < tin[u]) {
                    val[e] = rnd.nextLong();
                    acc[u] ^= val[e];
                    acc[v] ^= val[e];
                }
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            int u = order[i];
            if (parent[u] > 0) {
                val[via[u]] = acc[u];
                acc[parent[u]] ^= acc[u];
            }
        }
        long[] sorted = val.clone();
        Arrays.sort(sorted);
        HashMap<Long, Integer> count = new HashMap<>();
        for (long x : sorted) count.merge(x, 1, Integer::sum);
        int[] out = new int[m];
        for (int i = 0; i < m; i++) {
            out[i] = val[i] != 0 ? count.get(val[i]) - 1 : 0;  // viz: road
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][2];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : newLifelines(n, roads)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
