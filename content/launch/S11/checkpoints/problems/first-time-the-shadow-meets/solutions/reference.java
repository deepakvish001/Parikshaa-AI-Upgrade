import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, depth, head;

    static void build(int n, int[] u, int[] v) {
        int[] start = new int[n + 2], near = new int[2 * n], order = new int[n], weight = new int[n + 1], heavy = new int[n + 1];
        parent = new int[n + 1];
        depth = new int[n + 1];
        head = new int[n + 1];
        for (int i = 0; i < n - 1; i++) {
            start[u[i]]++;
            start[v[i]]++;
        }
        for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
        for (int i = 0; i < n - 1; i++) {
            near[--start[u[i]]] = v[i];
            near[--start[v[i]]] = u[i];
        }
        order[0] = 1;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int x = order[k];
            for (int e = start[x]; e < start[x + 1]; e++) {
                int y = near[e];
                if (y == parent[x]) continue;
                parent[y] = x;
                depth[y] = depth[x] + 1;
                order[size++] = y;
            }
        }
        for (int k = n - 1; k >= 0; k--) {
            int x = order[k], p = parent[x];
            weight[x]++;
            if (p == 0) continue;
            weight[p] += weight[x];
            if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
        }
        head[1] = 1;
        for (int k = 1; k < n; k++) {
            int x = order[k];
            head[x] = heavy[parent[x]] == x ? head[parent[x]] : x;
        }
    }

    static int lca(int u, int v) {
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) {
                int t = u;
                u = v;
                v = t;
            }
            u = parent[head[u]];
        }
        return depth[u] < depth[v] ? u : v;
    }

    static int dist(int u, int v) {
        return depth[u] + depth[v] - 2 * depth[lca(u, v)];
    }

    // corridor i joins u[i] and v[i]; stories[i] = {s1, a, b, s2, c, d}. Return one number for each story.
    static long[] firstMeetings(int n, int[] u, int[] v, int[][] stories) {
        build(n, u, v);
        long[] out = new long[stories.length];
        for (int i = 0; i < stories.length; i++) {
            int[] s = stories[i];
            int a = s[1], b = s[2], c = s[4], d = s[5];
            int first = dist(a, b), second = dist(c, d);
            int[] common = new int[4];
            int count = 0;
            for (int x : new int[] {lca(a, c), lca(a, d), lca(b, c), lca(b, d)}) {
                if (dist(a, x) + dist(x, b) == first && dist(c, x) + dist(x, d) == second) common[count++] = x;
            }
            long answer = -1;
            if (count > 0) {
                int length = -1, x = 0, y = 0;
                for (int p = 0; p < count; p++)
                    for (int r = 0; r < count; r++)
                        if (dist(common[p], common[r]) > length) {
                            length = dist(common[p], common[r]);
                            x = common[p];
                            y = common[r];
                        }
                if (dist(a, x) > dist(a, y)) {
                    int t = x;
                    x = y;
                    y = t;
                }
                long thief = (long) s[0] + dist(a, x);
                if (dist(c, x) <= dist(c, y)) {
                    if (thief == (long) s[3] + dist(c, x)) answer = 2 * thief;
                } else {
                    long guard = (long) s[3] + dist(c, y);
                    if (Math.abs(thief - guard) <= length) answer = thief + guard + length;
                }
            }
            out[i] = answer;  // viz: tell
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        int[][] stories = new int[q][6];
        for (int i = 0; i < q; i++)
            for (int k = 0; k < 6; k++) stories[i][k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long value : firstMeetings(n, u, v, stories)) out.append(value).append('\n');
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
