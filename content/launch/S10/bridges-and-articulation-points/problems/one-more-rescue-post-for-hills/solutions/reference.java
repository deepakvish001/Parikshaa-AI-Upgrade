import java.io.*;
import java.util.*;

public class Main {
    // posts: villages that have a post. roads[e] = {u, v}. Return {village, still exposed}.
    static int[] onePost(int n, int[] posts, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int e = 0; e < m; e++) {
            int u = roads[e][0], v = roads[e][1];
            to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
            to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], parent = new int[n + 1], via = new int[n + 1];
        int[] at = head.clone(), order = new int[n], st = new int[n];
        Arrays.fill(via, -1);
        int start = posts[0], seen = 0, depth = 0;
        order[seen++] = start;
        tin[start] = low[start] = 1;
        st[depth++] = start;
        while (depth > 0) {
            int u = st[depth - 1];
            int a = at[u];
            if (a >= 0) {
                at[u] = nxt[a];
                int v = to[a], e = a / 2;
                if (tin[v] == 0) {
                    order[seen++] = v;
                    tin[v] = low[v] = seen;
                    parent[v] = u;
                    via[v] = e;
                    st[depth++] = v;
                } else if (e != via[u]) {
                    low[u] = Math.min(low[u], tin[v]);
                }
            } else {
                depth--;
                if (parent[u] > 0) low[parent[u]] = Math.min(low[parent[u]], low[u]);
            }
        }
        int[] group = new int[n + 1], up = new int[n], sz = new int[n], smallest = new int[n];
        int total = 0;
        for (int u : order) {
            int p = parent[u];
            if (p > 0 && low[u] <= tin[p]) {
                group[u] = group[p];
            } else {
                group[u] = total;
                up[total] = p > 0 ? group[p] : 0;
                smallest[total] = u;
                total++;
            }
            int c = group[u];
            sz[c]++;
            smallest[c] = Math.min(smallest[c], u);
        }
        boolean[] has = new boolean[total];
        for (int p : posts) has[group[p]] = true;
        for (int c = total - 1; c > 0; c--)
            if (has[c]) has[up[c]] = true;
        int[] gain = new int[total];
        int exposed = 0, top = 0;
        for (int c = 0; c < total; c++)
            if (!has[c]) {
                gain[c] = gain[up[c]] + sz[c];  // viz: group
                exposed += sz[c];
                top = Math.max(top, gain[c]);
            }
        int village = n + 1;
        for (int c = 0; c < total; c++)
            if (gain[c] == top) village = Math.min(village, smallest[c]);
        return new int[] {village, exposed - top};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] posts = new int[k];
        for (int i = 0; i < k; i++) posts[i] = in.nextInt();
        int[][] roads = new int[m][2];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        int[] answer = onePost(n, posts, roads);
        System.out.println(answer[0] + " " + answer[1]);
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
