import java.io.*;
import java.util.*;

public class Main {
    // want[i] and fine[i] are for rooms 1..n; corridor j joins u[j] and v[j] and costs w[j].
    static long cheapestLines(int n, long[] want, long[] fine, int[] u, int[] v, long[] w) {
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int[] next = new int[2 * n];
        int[] to = new int[2 * n];
        long[] cost = new long[2 * n];
        int m = 0;
        for (int j = 0; j < n - 1; j++) {
            to[m] = v[j]; cost[m] = w[j]; next[m] = head[u[j]]; head[u[j]] = m++;
            to[m] = u[j]; cost[m] = w[j]; next[m] = head[v[j]]; head[v[j]] = m++;
        }
        int[] parent = new int[n + 1];
        int[] order = new int[n];
        int[] degree = new int[n + 1];
        long[] costUp = new long[n + 1];
        order[0] = 1;
        int size = 1;
        for (int h = 0; h < size; h++) {
            int room = order[h];
            for (int e = head[room]; e >= 0; e = next[e]) {
                int other = to[e];
                if (other == parent[room]) continue;
                parent[other] = room;
                costUp[other] = cost[e];
                degree[room]++;
                order[size++] = other;
            }
        }
        long[][] changes = new long[n + 1][];
        int[] filled = new int[n + 1];
        for (int i = 1; i <= n; i++) changes[i] = new long[degree[i]];
        long[] base = new long[n + 1];
        long[] result = new long[2];
        for (int h = n - 1; h >= 0; h--) {
            int room = order[h];
            Arrays.sort(changes[room]);
            for (int up = 0; up <= (room > 1 ? 1 : 0); up++) {
                long running = base[room];
                long best = running + fine[room] * Math.abs(up - want[room]);
                long t = 0;
                for (long change : changes[room]) {
                    running += change;
                    t++;
                    best = Math.min(best, running + fine[room] * Math.abs(t + up - want[room]));
                }
                result[up] = best;  // viz: room
            }
            if (room > 1) {
                int p = parent[room];
                base[p] += result[0];
                changes[p][filled[p]++] = result[1] + costUp[room] - result[0];
            }
        }
        return result[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] want = new long[n + 1];
        long[] fine = new long[n + 1];
        for (int i = 1; i <= n; i++) want[i] = in.nextLong();
        for (int i = 1; i <= n; i++) fine[i] = in.nextLong();
        int[] u = new int[n - 1];
        int[] v = new int[n - 1];
        long[] w = new long[n - 1];
        for (int j = 0; j < n - 1; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
            w[j] = in.nextLong();
        }
        System.out.println(cheapestLines(n, want, fine, u, v, w));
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
