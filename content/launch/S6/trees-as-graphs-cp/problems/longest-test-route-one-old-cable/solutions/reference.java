import java.io.*;
import java.util.*;

public class Main {
    // Returns {order from the root, parent, value of the edge to the parent}.
    static int[][] rootTree(int n, int root, int[] u, int[] v, int[] w) {
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], val = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int i = 0; i < n - 1; i++) {
            int c = w == null ? 1 : w[i];
            to[m] = v[i]; val[m] = c; nxt[m] = head[u[i]]; head[u[i]] = m++;
            to[m] = u[i]; val[m] = c; nxt[m] = head[v[i]]; head[v[i]] = m++;
        }
        int[] order = new int[n], par = new int[n + 1], up = new int[n + 1];
        order[0] = root;
        int tail = 1;
        for (int h = 0; h < tail; h++) {
            int x = order[h];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int y = to[e];
                if (y != par[x]) {
                    par[y] = x;
                    up[y] = val[e];
                    order[tail++] = y;
                }
            }
        }
        return new int[][] {order, par, up};
    }

    static int longestTest(int n, int[] u, int[] v, int[] w, int[] old) {
        int[] code = new int[w.length];
        for (int i = 0; i < w.length; i++) code[i] = 2 * w[i] + old[i];
        int[][] t = rootTree(n, 1, u, v, code);
        int[] none = new int[n + 1], one = new int[n + 1];
        int best = 0;
        for (int i = n - 1; i > 0; i--) {
            int x = t[0][i], p = t[1][x];
            int length = t[2][x] / 2;
            int a = 0, b = none[x] + length;
            if (t[2][x] % 2 == 0) {
                a = b;
                b = one[x] + length;
            }
            best = Math.max(Math.max(best, one[p] + a), Math.max(none[p] + b, Math.max(b, one[p])));  // viz: join
            none[p] = Math.max(none[p], a);
            one[p] = Math.max(one[p], Math.max(a, b));
        }
        return Math.max(best, one[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1], old = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
            old[i] = in.nextInt();
        }
        System.out.println(longestTest(n, u, v, w, old));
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
