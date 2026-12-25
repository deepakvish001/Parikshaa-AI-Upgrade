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

    static long[] worstJoint(int n, int[] home, int[] u, int[] v) {
        int[][] t = rootTree(n, 1, u, v, null);
        long[] inside = new long[n + 1], kept = new long[n + 1];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            inside[i] = home[i - 1];
            total += home[i - 1];
        }
        long best = 0, most = -1;
        for (int i = n - 1; i >= 0; i--) {
            int x = t[0][i];
            long left = total - home[x - 1], upper = total - inside[x];
            long lost = (left * (left - 1) - upper * (upper - 1)) / 2 - kept[x];
            if (lost > most || (lost == most && x < best)) {
                best = x;
                most = lost;
            }
            inside[t[1][x]] += inside[x];
            kept[t[1][x]] += inside[x] * (inside[x] - 1) / 2;  // viz: up
        }
        return new long[] {best, most};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] home = new int[n], u = new int[n - 1], v = new int[n - 1];
        for (int i = 0; i < n; i++) home[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        long[] answer = worstJoint(n, home, u, v);
        System.out.println(answer[0] + " " + answer[1]);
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
