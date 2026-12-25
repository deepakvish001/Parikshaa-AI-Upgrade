import java.io.*;
import java.util.*;

public class Main {
    static long cheapestKettles(int[] c, int[] from, int[] to, int k) {
        int n = c.length;
        int[] head = new int[n + 1];
        int[] next = new int[2 * n];
        int[] other = new int[2 * n];
        Arrays.fill(head, -1);
        int size = 0;
        for (int i = 0; i < n - 1; i++) {
            other[size] = to[i];
            next[size] = head[from[i]];
            head[from[i]] = size++;
            other[size] = from[i];
            next[size] = head[to[i]];
            head[to[i]] = size++;
        }
        int[] up = new int[n + 1];
        int[] order = new int[n];
        order[0] = 1;
        int filled = 1;
        for (int i = 0; i < n; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = other[e];
                if (u != up[v]) {
                    up[u] = v;
                    order[filled++] = u;
                }
            }
        }
        long huge = 1L << 60;
        long[] own = new long[n + 1];
        long[] spare = new long[n + 1];
        long[] child = new long[n + 1];
        long[] parent = new long[n + 1];
        long[] gains = new long[n];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i];
            long rest = 0, extra = huge;
            int count = 0;
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = other[e];
                if (u == up[v]) continue;
                long alone = Math.min(own[u], child[u]);
                rest += alone;
                extra = Math.min(extra, spare[u] - alone);
                if (alone > parent[u]) gains[count++] = alone - parent[u];
            }
            Arrays.sort(gains, 0, count);
            long kettle = c[v - 1] + rest;
            long taken = 0, held = 0;
            for (int j = 0; j < count && j < k; j++) {
                taken += gains[count - 1 - j];
                if (j < k - 1) held += gains[count - 1 - j];
            }
            own[v] = kettle - taken;
            spare[v] = kettle - held;
            child[v] = rest + extra;
            parent[v] = rest;  // viz: room
        }
        return Math.min(own[1], child[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] from = new int[n - 1];
        int[] to = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(cheapestKettles(c, from, to, k));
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
