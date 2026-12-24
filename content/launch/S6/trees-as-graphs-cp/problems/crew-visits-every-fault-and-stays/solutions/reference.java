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

    static long crewMetres(int n, int s, int[] faults, int[] u, int[] v, int[] w) {
        int[][] t = rootTree(n, s, u, v, w);
        long[] dist = new long[n + 1];
        for (int i = 1; i < n; i++) dist[t[0][i]] = dist[t[1][t[0][i]]] + t[2][t[0][i]];
        boolean[] holds = new boolean[n + 1];
        for (int f : faults) holds[f] = true;
        long total = 0, longest = 0;
        for (int i = n - 1; i > 0; i--) {
            int x = t[0][i];
            if (holds[x]) {
                holds[t[1][x]] = true;
                total += 2L * t[2][x];  // viz: need
            }
        }
        for (int f : faults) longest = Math.max(longest, dist[f]);
        return total - longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt(), k = in.nextInt();
        int[] faults = new int[k], u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        for (int i = 0; i < k; i++) faults[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(crewMetres(n, s, faults, u, v, w));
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
