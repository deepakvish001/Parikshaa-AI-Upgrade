import java.io.*;
import java.util.*;

public class Main {
    static int[][] low;
    static int[] at, deep;
    static int[][][] t;

    static int dist(int i, int j) {
        int a = at[i], b = at[j];
        if (a == b) return 0;
        if (a > b) {
            int s = a;
            a = b;
            b = s;
        }
        int h = 31 - Integer.numberOfLeadingZeros(b - a);
        return deep[i] + deep[j] - 2 * Math.min(low[h][a + 1], low[h][b - (1 << h) + 1]) + 2;
    }

    static int[] join(int[] x, int[] y) {
        if (x == null) return y;
        if (y == null) return x;
        int d = x[0], a = x[1], b = x[2];
        if (y[0] > d) {
            d = y[0];
            a = y[1];
            b = y[2];
        }
        for (int s = 1; s <= 2; s++)
            for (int u = 1; u <= 2; u++) {
                int e = dist(x[s], y[u]);
                if (e > d) {
                    d = e;
                    a = x[s];
                    b = y[u];
                }
            }
        return new int[] {d, a, b};
    }

    static int[] block(int l, int r) {
        if (l > r) return null;
        int h = 31 - Integer.numberOfLeadingZeros(r - l + 1);
        return join(t[h][l], t[h][r - (1 << h) + 1]);
    }
    // edges: {u, v}; posts[0] is keeper 1's spot; queries: {l, r}. Return one time for each meeting.
    static int[] meetingTimes(int n, int[][] edges, int[] posts, int[][] queries) {
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];
        Arrays.fill(head, -1);
        int c = 0;
        for (int[] e : edges)
            for (int s = 0; s < 2; s++) {
                to[c] = e[1 - s];
                nxt[c] = head[e[s]];
                head[e[s]] = c++;
            }
        int[] depth = new int[n + 1], tin = new int[n + 1], up = new int[n + 1], order = new int[n], stack = new int[n + 1];
        int top = 0, seen = 0;
        stack[top++] = 1;
        while (top > 0) {
            int x = stack[--top];
            tin[x] = seen;
            order[seen++] = depth[x];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != up[x]) {
                    up[y] = x;
                    depth[y] = depth[x] + 1;
                    stack[top++] = y;
                }
            }
        }
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        low = new int[levels][];
        low[0] = order;
        for (int h = 1, k = 1; h < levels; h++, k *= 2) {
            low[h] = new int[low[h - 1].length - k];
            for (int i = 0; i < low[h].length; i++) low[h][i] = Math.min(low[h - 1][i], low[h - 1][i + k]);
        }
        int m = posts.length;
        at = new int[m];
        deep = new int[m];
        for (int i = 0; i < m; i++) {
            at[i] = tin[posts[i]];
            deep[i] = depth[posts[i]];
        }
        int rows = 32 - Integer.numberOfLeadingZeros(m);
        t = new int[rows][][];
        t[0] = new int[m][];
        for (int i = 0; i < m; i++) t[0][i] = new int[] {0, i, i};
        for (int h = 1, k = 1; h < rows; h++, k *= 2) {
            t[h] = new int[m - 2 * k + 1][];
            for (int i = 0; i < t[h].length; i++) t[h][i] = join(t[h - 1][i], t[h - 1][i + k]);
        }
        int[] out = new int[queries.length];
        for (int q = 0; q < queries.length; q++) {
            int l = queries[q][0] - 1, r = queries[q][1] - 1, time = 0;
            if (l < r) {
                int[] far = block(l, r);
                int[] first = join(block(l, far[1] - 1), block(far[1] + 1, r));
                int[] second = join(block(l, far[2] - 1), block(far[2] + 1, r));
                time = (Math.min(first[0], second[0]) + 1) / 2;
            }
            out[q] = time;  // viz: meet
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        int[] posts = new int[m];
        for (int i = 0; i < m; i++) posts[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] p : queries) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : meetingTimes(n, edges, posts, queries)) sb.append(x).append('\n');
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
