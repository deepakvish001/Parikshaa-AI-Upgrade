import java.io.*;
import java.util.*;

public class Main {
    // Track i joins u[i] and v[i]; a[i] for one terminal end, b[i] for two. Return n + 1 numbers.
    static long[] terminalEarnings(int n, int[] u, int[] v, int[] a, int[] b) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], id = new int[2 * n];
        int edges = 0;
        for (int i = 0; i < n - 1; i++) {
            to[++edges] = v[i];
            id[edges] = i;
            next[edges] = head[u[i]];
            head[u[i]] = edges;
            to[++edges] = u[i];
            id[edges] = i;
            next[edges] = head[v[i]];
            head[v[i]] = edges;
        }
        int[] parent = new int[n + 1], edge = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int at = 0, size = 1; at < size; at++) {
            int x = order[at];
            for (int e = head[x]; e != 0; e = next[e])
                if (to[e] != parent[x]) {
                    parent[to[e]] = x;
                    edge[to[e]] = id[e];
                    order[size++] = to[e];
                }
        }
        long none = -1000000000000000000L;
        long[][] off = new long[n + 1][], on = new long[n + 1][];
        for (int x = 1; x <= n; x++) {
            off[x] = new long[] {0, none};
            on[x] = new long[] {none, 0};
        }
        for (int at = n - 1; at >= 1; at--) {
            int c = order[at], p = parent[c];
            long one = a[edge[c]], two = b[edge[c]];
            int m = off[c].length, h = off[p].length;
            long[] belowOff = new long[m], belowOn = new long[m];
            for (int j = 0; j < m; j++) {
                belowOff[j] = Math.max(off[c][j], on[c][j] + one);  // viz: child
                belowOn[j] = Math.max(off[c][j] + one, on[c][j] + two);
            }
            long[] newOff = new long[h + m - 1], newOn = new long[h + m - 1];
            Arrays.fill(newOff, none);
            Arrays.fill(newOn, none);
            for (int i = 0; i < h; i++)
                for (int j = 0; j < m; j++) {
                    newOff[i + j] = Math.max(newOff[i + j], off[p][i] + belowOff[j]);
                    newOn[i + j] = Math.max(newOn[i + j], on[p][i] + belowOn[j]);
                }
            off[p] = newOff; on[p] = newOn;  // viz: join
            off[c] = null;
            on[c] = null;
        }
        long[] answer = new long[n + 1];
        for (int k = 0; k <= n; k++) answer[k] = Math.max(off[1][k], on[1][k]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], a = new int[n - 1], b = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] answer = terminalEarnings(n, u, v, a, b);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k <= n; k++) out.append(answer[k]).append(k == n ? '\n' : ' ');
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
