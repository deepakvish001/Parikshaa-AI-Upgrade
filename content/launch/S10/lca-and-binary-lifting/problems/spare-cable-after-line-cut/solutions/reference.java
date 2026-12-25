import java.io.*;
import java.util.*;

public class Main {
    static int[] depth;
    static int[][] up;

    static int climb(int node, int steps) {
        for (int j = 0; j < 16; j++)
            if ((steps >> j & 1) != 0) node = up[j][node];
        return node;
    }

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        a = climb(a, depth[a] - depth[b]);
        if (a == b) return a;
        for (int j = 15; j >= 0; j--)
            if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
        return up[0][a];
    }

    static boolean below(int node, int x) {
        return depth[node] >= depth[x] && climb(node, depth[node] - depth[x]) == x;
    }

    static int walk(int s, int t, int k) {
        int top = meet(s, t);
        int first = depth[s] - depth[top], length = first + depth[t] - depth[top];
        if (k > length) return -1;
        return k <= first ? climb(s, k) : climb(t, length - k);
    }

    // plans[i] is {x, a, b, u, v, k}. Return one pole (or -1) per plan.
    static int[] poleAfter(int n, int[] parent, int[][] plans) {
        depth = new int[n + 1];
        up = new int[16][n + 1];
        Arrays.fill(up[0], 1);
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[parent[i]] + 1;
            up[0][i] = parent[i];
        }
        for (int j = 1; j < 16; j++)
            for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
        int[] answers = new int[plans.length];
        for (int i = 0; i < plans.length; i++) {
            int[] p = plans[i];
            int x = p[0], a = p[1], b = p[2], u = p[3], v = p[4], k = p[5];
            boolean side = below(u, x);
            int answer = -1;
            if (side == below(v, x)) answer = walk(u, v, k);
            else if (below(a, x) != below(b, x)) {
                int near = a, far = b;
                if (below(a, x) != side) { near = b; far = a; }
                int first = depth[u] + depth[near] - 2 * depth[meet(u, near)];
                answer = k <= first ? walk(u, near, k) : walk(far, v, k - first - 1);
            }
            answers[i] = answer;  // viz: plan
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] plans = new int[q][6];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 6; j++) plans[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : poleAfter(n, parent, plans)) out.append(answer).append('\n');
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
