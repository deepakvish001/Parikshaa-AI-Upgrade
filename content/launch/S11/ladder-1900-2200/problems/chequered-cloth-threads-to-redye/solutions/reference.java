import java.io.*;
import java.util.*;

public class Main {
    // demands[i] = {r, c, f}. Return one number per demand, -1 for a rejected one.
    static int[] redye(int n, int m, int[][] demands) {
        int[] parent = new int[n + m], flip = new int[n + m], zero = new int[n + m], one = new int[n + m];
        int[] out = new int[demands.length];
        for (int i = 0; i < n + m; i++) {
            parent[i] = i;
            zero[i] = 1;
        }
        int total = 0, at = 0;
        for (int[] q : demands) {
            int u = q[0] - 1, v = n + q[1] - 1, a = 0, b = 0;
            while (parent[u] != u) { a ^= flip[u]; u = parent[u]; }
            while (parent[v] != v) { b ^= flip[v]; v = parent[v]; }
            int d = a ^ b ^ q[2];
            if (u == v) {
                if (d != 0) {
                    out[at++] = -1;  // viz: bad
                    continue;
                }
            } else {
                if (zero[u] + one[u] < zero[v] + one[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                total -= Math.min(zero[u], one[u]) + Math.min(zero[v], one[v]);
                parent[v] = u;
                flip[v] = d;
                zero[u] += d != 0 ? one[v] : zero[v];
                one[u] += d != 0 ? zero[v] : one[v];
                total += Math.min(zero[u], one[u]);
            }
            out[at++] = total;  // viz: ok
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] demands = new int[q][3];
        for (int[] d : demands)
            for (int k = 0; k < 3; k++) d[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : redye(n, m, demands)) sb.append(x).append('\n');
        System.out.print(sb);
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
