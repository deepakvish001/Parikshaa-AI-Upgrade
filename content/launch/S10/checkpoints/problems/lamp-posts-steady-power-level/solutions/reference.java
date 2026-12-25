import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] root, int x) {
        while (root[x] != x) x = root[x] = root[root[x]];
        return x;
    }

    // cables[i] = {u, v, w}, asks[i] = {a, c}. Return one level or -1 for each ask.
    static int[] firstLevels(int[] b, int[][] cables, int[][] asks) {
        int n = b.length;
        int[] root = new int[2 * n], parent = new int[2 * n], level = new int[2 * n];
        long[] total = new long[2 * n];
        for (int i = 0; i < n; i++) {
            root[i] = i;
            parent[i] = -1;
            total[i] = b[i];
        }
        Arrays.sort(cables, (p, r) -> Integer.compare(p[2], r[2]));
        int size = n;
        for (int[] e : cables) {
            int x = findRoot(root, e[0] - 1), y = findRoot(root, e[1] - 1);
            if (x != y) {
                int node = size++;
                root[node] = node;
                parent[node] = -1;
                level[node] = e[2];
                total[node] = total[x] + total[y];  // viz: merge
                root[x] = root[y] = node;
                parent[x] = parent[y] = node;
            }
        }
        int[] best = new int[size], depth = new int[size], top = new int[size];
        int[][] up = new int[16][size];
        for (int node = size - 1; node >= 0; node--) {
            int above = parent[node];
            best[node] = -1;
            if (above < 0) {
                top[node] = node;
            } else {
                top[node] = top[above];
                depth[node] = depth[above] + 1;
                best[node] = best[above];
            }
            if (total[node] >= 0 && (above < 0 || level[above] > level[node])) {
                best[node] = level[node];  // viz: lit
            }
            up[0][node] = above < 0 ? node : above;
            for (int j = 1; j < 16; j++) up[j][node] = up[j - 1][up[j - 1][node]];
        }
        int[] answers = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            int x = asks[i][0] - 1, y = asks[i][1] - 1;
            if (top[x] != top[y]) {
                answers[i] = -1;
                continue;
            }
            if (depth[x] < depth[y]) {
                int t = x;
                x = y;
                y = t;
            }
            for (int j = 15; j >= 0; j--)
                if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
            if (x != y) {
                for (int j = 15; j >= 0; j--)
                    if (up[j][x] != up[j][y]) {
                        x = up[j][x];
                        y = up[j][y];
                    }
                x = parent[x];
            }
            answers[i] = best[x];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int q = in.nextInt();
        int[] b = new int[n];
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[][] cables = new int[m][];
        for (int i = 0; i < m; i++) cables[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        int[][] asks = new int[q][];
        for (int i = 0; i < q; i++) asks[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int answer : firstLevels(b, cables, asks)) out.append(answer).append('\n');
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
