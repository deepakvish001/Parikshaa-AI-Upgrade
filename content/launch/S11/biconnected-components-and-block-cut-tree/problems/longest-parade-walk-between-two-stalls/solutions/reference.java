import java.io.*;
import java.util.*;

public class Main {
    // lanes are {a, b, w}. Return the longest repeat-free length for every {u, v}.
    static long[] longestWalks(int n, int[][] lanes, int[][] queries) {
        int m = lanes.length;
        int[] first = new int[n + 1], nxt = new int[2 * m];
        java.util.Arrays.fill(first, -1);
        for (int c = 0; c < 2 * m; c++) {
            int from = lanes[c / 2][c % 2];
            nxt[c] = first[from];
            first[from] = c;
        }
        int[] disc = new int[n + 1], low = new int[n + 1], at = first.clone(), door = new int[n + 1];
        int[] block = new int[n + 1], depth = new int[n + 1], head = new int[n + 1];
        int[] work = new int[n + 1], stk = new int[n + 1], done = new int[n + 1];
        long[] deep = new long[n + 1], loop = new long[n + 1], pos = new long[n + 1], lengths = new long[n + 1];
        int wn = 1, sn = 0, dn = 0, blocks = 0, timer = 1;
        work[0] = 1;
        head[1] = 1;
        door[1] = -1;
        disc[1] = low[1] = 1;
        while (wn > 0) {
            int x = work[wn - 1];
            int c = at[x];
            if (c >= 0) {
                at[x] = nxt[c];
                int i = c / 2, to = lanes[i][1 - c % 2];
                long w = lanes[i][2];
                if (disc[to] == 0) {
                    disc[to] = low[to] = ++timer;
                    deep[to] = deep[x] + w;
                    head[to] = x;
                    door[to] = i;
                    stk[sn++] = to;
                    work[wn++] = to;
                } else if (i != door[x] && disc[to] < disc[x]) {
                    low[x] = Math.min(low[x], disc[to]);
                    loop[x] = deep[x] - deep[to] + w;
                }
                continue;
            }
            wn--;
            if (x == 1) continue;
            int p = head[x];
            low[p] = Math.min(low[p], low[x]);
            if (low[x] >= disc[p]) {
                blocks++;
                long length = 0;
                int y;
                do {
                    y = stk[--sn];
                    head[y] = p;
                    block[y] = blocks;
                    pos[y] = deep[y] - deep[p];
                    length = Math.max(length, loop[y]);
                    done[dn++] = y;
                } while (y != x);
                lengths[blocks] = length;
            }
        }
        long[] far = new long[n + 1];
        int[][] jump = new int[15][n + 1];
        for (int k = 0; k < 15; k++) jump[k][1] = 1;
        for (int i = dn - 1; i >= 0; i--) {
            int y = done[i];
            depth[y] = depth[head[y]] + 1;
            far[y] = far[head[y]] + Math.max(pos[y], lengths[block[y]] - pos[y]);
            jump[0][y] = head[y];
            for (int k = 1; k < 15; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
        }
        long[] answers = new long[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int u = queries[j][0], v = queries[j][1];
            if (depth[u] < depth[v]) {
                int t = u;
                u = v;
                v = t;
            }
            int x = u, y = v, gap = depth[u] - depth[v];
            for (int k = 0; k < 15; k++)
                if ((gap >> k & 1) == 1) x = jump[k][x];
            if (x == y) {
                answers[j] = far[u] - far[v];  // viz: ask
                continue;
            }
            for (int k = 14; k >= 0; k--)
                if (jump[k][x] != jump[k][y]) {
                    x = jump[k][x];
                    y = jump[k][y];
                }
            if (block[x] == block[y]) {
                long length = lengths[block[x]], apart = Math.abs(pos[x] - pos[y]);
                answers[j] = far[u] - far[x] + far[v] - far[y] + Math.max(apart, length - apart);
            } else {
                answers[j] = far[u] + far[v] - 2 * far[head[x]];
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] lanes = new int[m][];
        for (int i = 0; i < m; i++) lanes[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        int[][] queries = new int[q][];
        for (int i = 0; i < q; i++) queries[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (long a : longestWalks(n, lanes, queries)) out.append(a).append('\n');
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
