import java.io.*;
import java.util.*;

public class Main {
    static long[] exchangeCosts(int n, int k, int[][] roads) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], cost = new int[2 * n];
        java.util.Arrays.fill(head, -1);
        int links = 0;
        for (int[] road : roads) {
            for (int side = 0; side < 2; side++) {
                int u = road[side];
                to[links] = road[1 - side];
                cost[links] = road[2];
                next[links] = head[u];
                head[u] = links++;
            }
        }
        int[] parent = new int[n + 1], length = new int[n + 1], order = new int[n], size = new int[n + 1];
        order[0] = 1;
        int seen = 1;
        for (int i = 0; i < seen; i++) {
            int v = order[i];
            for (int h = head[v]; h >= 0; h = next[h]) {
                int u = to[h];
                if (u != parent[v]) {
                    parent[u] = v;
                    length[u] = cost[h];
                    order[seen++] = u;
                }
            }
        }
        java.util.Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];

        long[] downPrice = new long[n + 1], upPrice = new long[n + 1], total = new long[n + 1];
        long[] first = new long[n + 1], second = new long[n + 1], above = new long[n + 1];
        for (int i = 1; i < n; i++) {
            int v = order[i];
            downPrice[v] = (long) length[v] * ((size[v] + k - 1) / k);
            upPrice[v] = (long) length[v] * ((n - size[v] + k - 1) / k);
            total[1] += downPrice[v];
        }
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], p = parent[v];
            long value = downPrice[v] + first[v];  // viz: branch
            if (value > first[p]) {
                second[p] = first[p];
                first[p] = value;
            } else if (value > second[p]) {
                second[p] = value;
            }
        }
        for (int i = 1; i < n; i++) {
            int v = order[i], p = parent[v];
            long other = downPrice[v] + first[v] == first[p] ? second[p] : first[p];
            above[v] = upPrice[v] + Math.max(above[p], other);
            total[v] = total[p] - downPrice[v] + upPrice[v];
        }
        long[] answer = new long[n];
        for (int v = 1; v <= n; v++) answer[v - 1] = total[v] - Math.max(first[v], above[v]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[][] roads = new int[n - 1][3];
        for (int i = 0; i < n - 1; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        long[] answer = exchangeCosts(n, k, roads);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? " " : "\n");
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
