import java.io.*;
import java.util.*;

public class Main {
    // Corridor i has its arrow from from[i] to to[i]. Return the fewest repaints.
    static int fewestTurns(int n, int k, int[] from, int[] to) {
        int[] head = new int[n + 1], next = new int[2 * n], end = new int[2 * n], turn = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int i = 0; i < n - 1; i++) {
            end[m] = to[i];
            turn[m] = 0;
            next[m] = head[from[i]];
            head[from[i]] = m++;
            end[m] = from[i];
            turn[m] = 1;
            next[m] = head[to[i]];
            head[to[i]] = m++;
        }
        int[] parent = new int[n + 1], way = new int[n + 1], order = new int[n];
        order[0] = 1;
        int got = 1;
        for (int i = 0; i < n; i++) {
            int u = order[i];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = end[e];
                if (v != parent[u]) {
                    parent[v] = u;
                    way[v] = turn[e];
                    order[got++] = v;
                }
            }
        }
        int size = k + 1;
        final int far = 1000000000;
        int[][] cost = new int[n + 1][size];
        int[] below = new int[size], above = new int[size];
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], u = parent[v];
            int low = far;
            for (int x = 0; x < size; x++) {
                below[x] = low;
                low = Math.min(low, cost[v][x]);
            }
            low = far;
            for (int x = size - 1; x >= 0; x--) {
                above[x] = low;
                low = Math.min(low, cost[v][x]);
            }
            for (int x = 0; x < size; x++) {
                if (way[v] == 0) cost[u][x] += Math.min(above[x], below[x] + 1);
                else cost[u][x] += Math.min(below[x], above[x] + 1);
            }  // viz: join
        }
        int best = far;
        for (int x : cost[1]) best = Math.min(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] from = new int[n - 1], to = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(fewestTurns(n, k, from, to));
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
