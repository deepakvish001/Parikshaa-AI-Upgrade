import java.io.*;
import java.util.*;

public class Main {
    static int[] depth;
    static int[][] up;

    static void build(int n, int[][] edges) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        depth = new int[n + 1];
        up = new int[16][n + 1];
        Arrays.fill(up[0], 1);
        int[] order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int v = order[at];
            for (int w : near.get(v))
                if (w != up[0][v]) {
                    up[0][w] = v;
                    depth[w] = depth[v] + 1;
                    order[size++] = w;
                }
        }
        for (int j = 1; j < 16; j++)
            for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    }

    static int rise(int v, int k) {
        for (int j = 0; k > 0; j++, k >>= 1)
            if ((k & 1) == 1) v = up[j][v];
        return v;
    }

    static int lca(int x, int y) {
        if (depth[x] < depth[y]) {
            int s = x;
            x = y;
            y = s;
        }
        x = rise(x, depth[x] - depth[y]);
        if (x == y) return x;
        for (int j = 15; j >= 0; j--)
            if (up[j][x] != up[j][y]) {
                x = up[j][x];
                y = up[j][y];
            }
        return up[0][x];
    }

    static int dist(int x, int y) {
        return depth[x] + depth[y] - 2 * depth[lca(x, y)];
    }

    static int step(int x, int y, int k) {
        int top = lca(x, y);
        if (k <= depth[x] - depth[top]) return rise(x, k);
        return rise(y, depth[x] + depth[y] - 2 * depth[top] - k);
    }

    static int deeper(int x, int y) {
        return depth[x] >= depth[y] ? x : y;
    }
    // Each query is {a, b, t, c, d, u}. Return {w, x, y} for each, with w = -1 if the bags never meet.
    static List<int[]> firstMeetings(int n, int[][] edges, int[][] queries) {
        build(n, edges);
        List<int[]> answers = new ArrayList<>();
        for (int[] one : queries) {
            int a = one[0], b = one[1], t = one[2], c = one[3], d = one[4], u = one[5];
            int ab = lca(a, b);
            int p = deeper(ab, deeper(lca(a, c), lca(b, c)));
            int q = deeper(ab, deeper(lca(a, d), lca(b, d)));
            if (p == q && dist(c, p) + dist(p, d) != dist(c, d)) {
                answers.add(new int[] {-1, 0, 0});
                continue;
            }
            if (dist(a, p) > dist(a, q)) {
                int s = p;
                p = q;
                q = s;
            }
            int length = dist(p, q);
            int first = t + dist(a, p);
            int second = u + dist(c, p);  // viz: enter
            if (dist(c, p) <= dist(c, q)) {
                if (first == second) answers.add(new int[] {2 * first, p, p});  // viz: same
                else answers.add(new int[] {-1, 0, 0});
                continue;
            }
            int off = second - first;
            if (off < 0 || off > 2 * length) {
                answers.add(new int[] {-1, 0, 0});
                continue;
            }
            int x = step(p, q, off / 2), y = step(p, q, (off + 1) / 2);
            answers.add(new int[] {first + second, Math.min(x, y), Math.max(x, y)});  // viz: cross
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        int[][] queries = new int[q][6];
        for (int[] one : queries)
            for (int i = 0; i < 6; i++) one[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] r : firstMeetings(n, edges, queries)) {
            if (r[0] < 0) out.append("-1\n");
            else out.append(r[0]).append(' ').append(r[1]).append(' ').append(r[2]).append('\n');
        }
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
