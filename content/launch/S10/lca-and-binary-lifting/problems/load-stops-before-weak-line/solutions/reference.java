import java.io.*;
import java.util.*;

public class Main {
    static int[][] up, low;
    static int[] depth;
    static int levels;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        int d = depth[a] - depth[b];
        for (int k = 0; k < levels; k++)
            if ((d >> k & 1) == 1) a = up[k][a];
        if (a == b) return a;
        for (int k = levels - 1; k >= 0; k--)
            if (up[k][a] != up[k][b]) {
                a = up[k][a];
                b = up[k][b];
            }
        return up[0][a];
    }

    static int weakest(int x, int steps) {
        int best = 1000000000;
        for (int k = 0; k < levels; k++)
            if ((steps >> k & 1) == 1) {
                best = Math.min(best, low[k][x]);
                x = up[k][x];
            }
        return best;
    }

    // rating[i] belongs to the line above pole i. Each request is {u, v, w}. Return one pole per request.
    static int[] stopPole(int n, int[] parent, int[] rating, int[][] requests) {
        levels = 1;
        while ((1 << levels) <= n) levels++;
        up = new int[levels][n + 1];
        low = new int[levels][n + 1];
        depth = new int[n + 1];
        up[0][1] = 1;
        low[0][1] = 1000000000;
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            low[0][i] = rating[i];
            depth[i] = depth[parent[i]] + 1;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) {
                up[k][i] = up[k - 1][up[k - 1][i]];
                low[k][i] = Math.min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
            }
        int[] answers = new int[requests.length];
        for (int t = 0; t < requests.length; t++) {
            int u = requests[t][0], v = requests[t][1], w = requests[t][2];
            int top = meet(u, v);
            int x = u;
            for (int k = levels - 1; k >= 0; k--) {
                if (depth[x] - (1 << k) >= depth[top] && low[k][x] >= w) {
                    x = up[k][x];  // viz: climb
                }
            }
            if (x != top) {
                answers[t] = x;
                continue;
            }
            int need = depth[v] - depth[top];
            if (weakest(v, need) >= w) {
                answers[t] = v;  // viz: clean
                continue;
            }
            int y = v;
            for (int k = levels - 1; k >= 0; k--)
                if ((1 << k) < need && weakest(up[k][y], need - (1 << k)) < w) {
                    y = up[k][y];
                    need -= 1 << k;
                }
            answers[t] = parent[y];  // viz: down
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] rating = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) rating[i] = in.nextInt();
        int[][] requests = new int[q][3];
        for (int[] request : requests)
            for (int i = 0; i < 3; i++) request[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int pole : stopPole(n, parent, rating, requests)) out.append(pole).append('\n');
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
