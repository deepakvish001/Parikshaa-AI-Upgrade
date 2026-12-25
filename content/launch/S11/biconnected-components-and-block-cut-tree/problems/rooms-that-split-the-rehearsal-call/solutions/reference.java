import java.io.*;
import java.util.*;

public class Main {
    static int[] splitRooms(int n, int m, int q, int[] u, int[] v, int[] lists) {
        int[] head = new int[n + 1];
        int[] nxt = new int[2 * m + 1];
        int[] to = new int[2 * m + 1];
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int i = 0; i < m; i++) {
            int a = u[i];
            int b = v[i];
            to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
            to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
        }
        int[] tin = new int[n + 1];
        int[] low = new int[n + 1];
        int[] par = new int[n + 1];
        int[] pe = new int[n + 1];
        int[] it = new int[n + 1];
        int[] stk = new int[n + 1];
        int[] order = new int[n + 1];
        int seen = 1;
        int top = 1;
        order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
        while (top > 0) {
            int x = stk[top - 1];
            int e = it[x];
            if (e >= 0) {
                it[x] = nxt[e];
                int y = to[e];
                if (tin[y] == 0) {
                    par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                    order[seen] = y; seen++;
                    tin[y] = seen; low[y] = seen;
                    stk[top] = y; top++;
                } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
            } else {
                top--;
                if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
            }
        }
        int V = 2 * n + 1;
        int[] blk = new int[n + 1];
        int[] up = new int[2 * n + 1];
        int[] bfs = new int[2 * n + 1];
        int[] kids = new int[n + 1];
        int[] weight = new int[2 * n + 1];
        int[] pre = new int[2 * n + 1];
        int[] dep = new int[2 * n + 1];
        int[] size = new int[2 * n + 1];
        int[] heavy = new int[2 * n + 1];
        int[] head_of = new int[2 * n + 1];
        int[] pos = new int[2 * n + 1];
        int[] nxt_pos = new int[2 * n + 1];
        int[] at = new int[2 * n + 1];
        int[] keys = new int[n + 1];
        int count_nodes = 0;
        bfs[count_nodes] = 1; count_nodes++;
        for (int j = 1; j < seen; j++) {
            int x = order[j];
            int p = par[x];
            blk[x] = low[x] >= tin[p] ? x : blk[p];
            if (blk[x] == x) {
                kids[p]++;
                up[n + x] = p;
                bfs[count_nodes] = n + x; count_nodes++;
            }
            up[x] = n + blk[x];
            bfs[count_nodes] = x; count_nodes++;
        }
        for (int x = 1; x <= n; x++) weight[x] = kids[x] >= (x == 1 ? 2 : 1) ? 1 : 0;
        up[1] = 1;
        pre[1] = weight[1];
        for (int j = 1; j < count_nodes; j++) {
            int x = bfs[j];
            int p = up[x];
            dep[x] = dep[p] + 1;
            pre[x] = pre[p] + (x <= n ? weight[x] : 0);
        }
        for (int j = count_nodes - 1; j > 0; j--) {
            int x = bfs[j];
            int p = up[x];
            size[x]++;
            size[p] += size[x];
            if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
        }
        head_of[1] = 1;
        nxt_pos[1] = 1;
        at[0] = 1;
        for (int j = 1; j < count_nodes; j++) {
            int x = bfs[j];
            int p = up[x];
            head_of[x] = heavy[p] == x ? head_of[p] : x;
            pos[x] = nxt_pos[p];
            nxt_pos[p] += size[x];
            nxt_pos[x] = pos[x] + 1;
            at[pos[x]] = x;
        }
        int[] out = new int[q];
        int from = 0;
        for (int i = 0; i < q; i++) {
            int k = lists[from];
            from++;
            int listed = 0;
            for (int j = 0; j < k; j++) {
                int room = lists[from + j];
                keys[j] = pos[room];
                listed += weight[room];
            }
            from += k;
            Arrays.sort(keys, 0, k);
            int total = 0;
            int highest = at[keys[0]];
            for (int j = 0; j < k; j++) {
                int x = at[keys[j]];
                int y = at[keys[(j + 1) % k]];
                int both = pre[x] + pre[y];
                while (head_of[x] != head_of[y]) {
                    if (dep[head_of[x]] < dep[head_of[y]]) y = up[head_of[y]];
                    else x = up[head_of[x]];
                }
                int meet = dep[x] < dep[y] ? x : y;
                total += both - 2 * pre[meet];
                if (dep[meet] < dep[highest]) highest = meet;
            }
            int top_weight = highest <= n ? weight[highest] : 0;
            out[i] = total / 2 + top_weight - listed; // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] u = new int[m], v = new int[m], lists = new int[80001];
        for (int i = 0; i < m; i++) { u[i] = in.nextInt(); v[i] = in.nextInt(); }
        int used = 0;
        for (int i = 0; i < q; i++) {
            int k = in.nextInt();
            lists[used++] = k;
            for (int j = 0; j < k; j++) lists[used++] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int answer : splitRooms(n, m, q, u, v, lists)) text.append(answer).append('\n');
        System.out.print(text);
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
