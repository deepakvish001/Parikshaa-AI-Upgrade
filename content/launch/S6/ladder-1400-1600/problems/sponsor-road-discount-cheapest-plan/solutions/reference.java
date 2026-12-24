import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, w, s}. Returns {amount, road number}.
    static long[] bestPlan(int n, long[][] roads) {
        int[] parent = new int[n + 1], size = new int[n + 1];
        long[] above = new long[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        long[][] order = roads.clone();
        Arrays.sort(order, (x, y) -> Long.compare(x[2], y[2]));
        long total = 0;
        int joined = 0;
        for (long[] road : order) {
            int a = (int) road[0], b = (int) road[1];
            while (parent[a] != a) a = parent[a];
            while (parent[b] != b) b = parent[b];
            if (a == b) continue;
            if (size[a] > size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent[a] = b;
            above[a] = road[2];
            size[b] += size[a];
            total += road[2];
            joined++;
        }
        if (joined != n - 1) return new long[] {-1, 0};
        long best = total, pick = 0;
        for (int j = 0; j < roads.length; j++) {
            int u = (int) roads[j][0], v = (int) roads[j][1];
            long high = 0;
            while (u != v) {
                if (parent[u] == u || (parent[v] != v && above[v] < above[u])) {
                    high = Math.max(high, above[v]);
                    v = parent[v];
                } else {
                    high = Math.max(high, above[u]);
                    u = parent[u];
                }
            }
            long value = total + roads[j][2] - high - roads[j][3];  // viz: try
            if (value < best) {
                best = value;
                pick = j + 1;
            }
        }
        return new long[] {best, pick};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] roads = new long[m][4];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 4; k++) roads[i][k] = in.nextLong();
        long[] answer = bestPlan(n, roads);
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
