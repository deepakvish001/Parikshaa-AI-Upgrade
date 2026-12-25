import java.io.*;
import java.util.*;

public class Main {
    static int[] tin, order, par, sz, heavyHead, heavy, endA, endB, head, nxt, to, len;
    static long[] far;
    static long best;

    static int lca(int a, int b) {
        while (heavyHead[a] != heavyHead[b]) {
            if (tin[heavyHead[a]] < tin[heavyHead[b]]) {
                int t = a; a = b; b = t;
            }
            a = par[heavyHead[a]];
        }
        return tin[a] < tin[b] ? a : b;
    }

    static long dist(int a, int b) {
        return far[a] + far[b] - 2 * far[lca(a, b)];
    }

    static void joinEnds(int node) {
        int l = 2 * node, r = l + 1;
        if (endA[l] == 0 || endA[r] == 0) {
            int s = endA[l] == 0 ? r : l;
            endA[node] = endA[s];
            endB[node] = endB[s];
            return;
        }
        int a = endA[l], b = endB[l], c = endA[r], d = endB[r];
        int[] p = {a, b, c, d, a, c, a, d, b, c, b, d};
        long length = -1;
        for (int i = 0; i < 12; i += 2) {
            long x = dist(p[i], p[i + 1]);
            if (x > length) {
                length = x;
                endA[node] = p[i];
                endB[node] = p[i + 1];
            }
        }
    }

    static void look(int v, int node) {
        best = Math.max(best, Math.max(dist(v, endA[node]), dist(v, endB[node])));
    }

    // cables[j] = {x, y, len}; reports[i] = {v, broken cable numbers...}. Append the answers to out.
    static void farthestAfterCuts(int n, int[][] cables, int[][] reports, StringBuilder out) {
        head = new int[n + 1];
        Arrays.fill(head, -1);
        nxt = new int[2 * n];
        to = new int[2 * n];
        len = new int[2 * n];
        int e = 0;
        for (int[] c : cables) {
            for (int side = 0; side < 2; side++) {
                int x = c[side], y = c[1 - side];
                to[e] = y; len[e] = c[2]; nxt[e] = head[x]; head[x] = e++;
            }
        }
        par = new int[n + 1];
        far = new long[n + 1];
        tin = new int[n + 1];
        sz = new int[n + 1];
        heavy = new int[n + 1];
        heavyHead = new int[n + 1];
        order = new int[n];
        int[] first = new int[n];
        first[0] = 1;
        int count = 1;
        for (int i = 0; i < count; i++) {
            int x = first[i];
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y == par[x]) continue;
                par[y] = x;
                far[y] = far[x] + len[k];
                first[count++] = y;
            }
        }
        Arrays.fill(sz, 1);
        for (int i = n - 1; i > 0; i--) {
            int x = first[i], p = par[x];
            sz[p] += sz[x];
            if (heavy[p] == 0 || sz[heavy[p]] < sz[x]) heavy[p] = x;
        }
        int[] stack = new int[n + 1];
        int top = 0, placed = 0;
        stack[top++] = 1;
        heavyHead[1] = 1;
        while (top > 0) {
            int x = stack[--top];
            tin[x] = placed;
            order[placed++] = x;
            for (int k = head[x]; k >= 0; k = nxt[k]) {
                int y = to[k];
                if (y != par[x] && y != heavy[x]) {
                    heavyHead[y] = y;
                    stack[top++] = y;
                }
            }
            if (heavy[x] != 0) {
                heavyHead[heavy[x]] = heavyHead[x];
                stack[top++] = heavy[x];
            }
        }
        int size = 1;
        while (size < n) size *= 2;
        endA = new int[2 * size];
        endB = new int[2 * size];
        for (int i = 0; i < n; i++) endA[size + i] = endB[size + i] = order[i];
        for (int node = size - 1; node > 0; node--) joinEnds(node);
        for (int[] r : reports) {
            int v = r[0], k = r.length - 1;
            long[] keys = new long[k];
            for (int i = 0; i < k; i++) {
                int[] c = cables[r[i + 1] - 1];
                int child = par[c[1]] == c[0] ? c[1] : c[0];
                keys[i] = tin[child];
            }
            Arrays.sort(keys);
            int root = 1;
            for (long key : keys) {
                int c = order[(int) key];
                if (tin[c] <= tin[v] && tin[v] < tin[c] + sz[c]) root = c;  // viz: above
            }
            int start = tin[root], stop = tin[root] + sz[root];
            best = 0;
            for (int i = 0; i <= k; i++) {
                int a = start, b;
                if (i == k) {
                    b = stop;
                } else {
                    int c = order[(int) keys[i]];
                    if (!(start <= tin[c] && tin[c] < stop && c != root)) continue;
                    b = tin[c];  // viz: hole
                    start = tin[c] + sz[c];
                }
                for (int lo = a + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
                    if ((lo & 1) == 1) look(v, lo++);  // viz: block
                    if ((hi & 1) == 1) look(v, --hi);
                }
            }
            out.append(best).append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] cables = new int[n - 1][3];
        for (int[] c : cables) for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        int[][] reports = new int[q][];
        for (int i = 0; i < q; i++) {
            int v = in.nextInt(), k = in.nextInt();
            reports[i] = new int[k + 1];
            reports[i][0] = v;
            for (int j = 1; j <= k; j++) reports[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        farthestAfterCuts(n, cables, reports, out);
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
