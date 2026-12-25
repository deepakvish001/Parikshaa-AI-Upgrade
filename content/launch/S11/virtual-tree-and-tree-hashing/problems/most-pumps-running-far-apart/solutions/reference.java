import java.io.*;
import java.util.*;

public class Main {
    static final int L = 15;
    static int[] dep, tin, byTin;
    static int[][] up, mn;
    static long[] dist;

    static void build(int n, int[][] tracks) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], len = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int[] t : tracks)
            for (int s = 0; s < 2; s++) {
                to[m] = t[1 - s];
                len[m] = t[2];
                next[m] = head[t[s]];
                head[t[s]] = m++;
            }
        dep = new int[n + 1];
        tin = new int[n + 1];
        byTin = new int[n];
        dist = new long[n + 1];
        up = new int[L][n + 1];
        mn = new int[L][n + 1];
        up[0][1] = 1;
        mn[0][1] = 1000000000;
        int[] stack = new int[n + 1];
        int top = 0, clock = 0;
        stack[top++] = 1;
        while (top > 0) {
            int v = stack[--top];
            tin[v] = clock;
            byTin[clock++] = v;
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = to[e];
                if (u == up[0][v]) continue;
                up[0][u] = v;
                mn[0][u] = len[e];
                dep[u] = dep[v] + 1;
                dist[u] = dist[v] + len[e];
                stack[top++] = u;
            }
        }
        for (int j = 1; j < L; j++)
            for (int v : byTin) {
                int half = up[j - 1][v];
                up[j][v] = up[j - 1][half];
                mn[j][v] = Math.min(mn[j - 1][v], mn[j - 1][half]);
            }
    }

    static int lca(int a, int b) {
        if (dep[a] < dep[b]) {
            int t = a;
            a = b;
            b = t;
        }
        for (int j = 0; j < L; j++)
            if (((dep[a] - dep[b]) >> j & 1) == 1) a = up[j][a];
        if (a == b) return a;
        for (int j = L - 1; j >= 0; j--)
            if (up[j][a] != up[j][b]) {
                a = up[j][a];
                b = up[j][b];
            }
        return up[0][a];
    }

    static int narrowest(int v, int top) {
        int d = dep[v] - dep[top], best = 1000000000;
        for (int j = 0; j < L; j++)
            if ((d >> j & 1) == 1) {
                best = Math.min(best, mn[j][v]);
                v = up[j][v];
            }
        return best;
    }

    static int[] small(int[] listed) {
        int k = listed.length;
        int[] key = new int[k];
        for (int i = 0; i < k; i++) key[i] = tin[listed[i]];
        Arrays.sort(key);
        int[] all = Arrays.copyOf(key, 2 * k - 1);
        for (int i = 0; i + 1 < k; i++) all[k + i] = tin[lca(byTin[key[i]], byTin[key[i + 1]])];
        Arrays.sort(all);
        int size = 0;
        for (int i = 0; i < all.length; i++)
            if (i == 0 || all[i] != all[i - 1]) all[size++] = all[i];
        int[] vs = new int[size];
        for (int i = 0; i < size; i++) vs[i] = byTin[all[i]];
        return vs;
    }

    static long[] mostSpread(int n, int[][] tracks, int[] gaps, int[][] queries) {
        build(n, tracks);
        long far = 1000000000000000L;
        long[] near = new long[n + 1], answers = new long[queries.length];
        Arrays.fill(near, far);
        for (int q = 0; q < queries.length; q++) {
            int gap = gaps[q];
            int[] vs = small(queries[q]);
            for (int v : queries[q]) near[v] = 0;
            long kept = queries[q].length;
            for (int i = vs.length - 1; i > 0; i--) {
                int v = vs[i], top = lca(vs[i - 1], v);
                long reach = near[v] + dist[v] - dist[top];
                boolean clash = reach + near[top] < gap;
                if (clash) kept--;
                near[top] = clash ? Math.max(near[top], reach) : Math.min(near[top], reach);  // viz: merge
                near[v] = far;
            }
            near[vs[0]] = far;
            answers[q] = kept;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] tracks = new int[n - 1][3];
        for (int[] t : tracks)
            for (int i = 0; i < 3; i++) t[i] = in.nextInt();
        int[] gaps = new int[q];
        int[][] queries = new int[q][];
        for (int i = 0; i < q; i++) {
            queries[i] = new int[in.nextInt()];
            gaps[i] = in.nextInt();
            for (int j = 0; j < queries[i].length; j++) queries[i][j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : mostSpread(n, tracks, gaps, queries)) text.append(x).append('\n');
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
