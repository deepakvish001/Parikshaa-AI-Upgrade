import java.io.*;
import java.util.*;

public class Main {
    static long[] join(long[] f, long[] g) {
        return new long[] {f[0] + g[0], Math.min(g[2], Math.max(g[1], f[1] + g[0])), Math.min(g[2], Math.max(g[1], f[2] + g[0]))};
    }

    static ArrayList<Integer> pieces(int left, int right, int size) {
        ArrayList<Integer> first = new ArrayList<>(), last = new ArrayList<>();
        for (left += size, right += size + 1; left < right; left /= 2, right /= 2) {
            if ((left & 1) == 1) first.add(left++);
            if ((right & 1) == 1) last.add(--right);
        }
        for (int k = last.size() - 1; k >= 0; k--) first.add(last.get(k));
        return first;
    }

    static void change(long[][] up, long[][] down, int k, long x, long C) {
        up[k] = down[k] = new long[] {x, 0, C};
        for (k /= 2; k > 0; k /= 2) {
            down[k] = join(down[2 * k], down[2 * k + 1]);
            up[k] = join(up[2 * k + 1], up[2 * k]);
        }
    }

    // d[0] is island 1. An operation is {1, u, v, w} or {2, i, x, 0}.
    static ArrayList<Long> tankLevels(int n, long C, long[] d, int[][] routes, long[][] ops) {
        ArrayList<ArrayList<Integer>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] r : routes) { near.get(r[0]).add(r[1]); near.get(r[1]).add(r[0]); }
        int[] parent = new int[n + 1], depth = new int[n + 1], order = new int[n], heavy = new int[n + 1];
        int[] weight = new int[n + 1], head = new int[n + 1], place = new int[n + 1];
        order[0] = 1;
        for (int k = 0, tail = 1; k < n; k++) {
            int x = order[k];
            for (int y : near.get(x))
                if (y != parent[x]) { parent[y] = x; depth[y] = depth[x] + 1; order[tail++] = y; }
        }
        Arrays.fill(weight, 1);
        for (int k = n - 1; k > 0; k--) {
            int x = order[k], p = parent[x];
            weight[p] += weight[x];
            if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
        }
        int now = 0;
        for (int x : order) {
            if (head[x] != 0) continue;
            for (int y = x; y != 0; y = heavy[y]) { head[y] = x; place[y] = now++; }
        }
        int size = 1;
        while (size < n) size *= 2;
        long[][] up = new long[2 * size][], down = new long[2 * size][];
        for (int k = 0; k < 2 * size; k++) up[k] = down[k] = new long[] {0, 0, C};
        for (int i = 1; i <= n; i++) change(up, down, size + place[i], d[i - 1], C);
        ArrayList<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            if (op[0] == 2) { change(up, down, size + place[(int) op[1]], op[2], C); continue; }
            int u = (int) op[1], v = (int) op[2];
            long w = op[3];
            ArrayList<int[]> rise = new ArrayList<>(), fall = new ArrayList<>();
            while (head[u] != head[v]) {
                if (depth[head[u]] >= depth[head[v]]) {
                    rise.add(new int[] {place[head[u]], place[u]});
                    u = parent[head[u]];
                } else {
                    fall.add(new int[] {place[head[v]], place[v]});
                    v = parent[head[v]];
                }
            }
            if (depth[u] >= depth[v]) rise.add(new int[] {place[v], place[u]});
            else fall.add(new int[] {place[u], place[v]});
            for (int[] run : rise) {
                ArrayList<Integer> nodes = pieces(run[0], run[1], size);
                for (int k = nodes.size() - 1; k >= 0; k--) {
                    long[] s = up[nodes.get(k)];
                    w = Math.min(s[2], Math.max(s[1], w + s[0]));  // viz: rise
                }
            }
            for (int i = fall.size() - 1; i >= 0; i--)
                for (int k : pieces(fall.get(i)[0], fall.get(i)[1], size)) {
                    long[] s = down[k];
                    w = Math.min(s[2], Math.max(s[1], w + s[0]));  // viz: fall
                }
            answers.add(w);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long C = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        int[][] routes = new int[n - 1][2];
        for (int[] r : routes) { r[0] = in.nextInt(); r[1] = in.nextInt(); }
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextLong();
            op[1] = in.nextLong();
            op[2] = in.nextLong();
            if (op[0] == 1) op[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long value : tankLevels(n, C, d, routes, ops)) out.append(value).append('\n');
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
