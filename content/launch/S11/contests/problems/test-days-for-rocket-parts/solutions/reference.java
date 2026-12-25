import java.io.*;
import java.util.*;

public class Main {
    static int[] head, next, to, level, used, queue, path;
    static long[] cap;
    static int count;

    static void add(int u, int v, long forward, long backward) {
        if (u == v) return;
        to[count] = v;
        cap[count] = forward;
        next[count] = head[u];
        head[u] = count++;
        to[count] = u;
        cap[count] = backward;
        next[count] = head[v];
        head[v] = count++;
    }

    static long run(int size, long huge) {
        long total = 0;
        level = new int[size];
        used = new int[size];
        queue = new int[size];
        path = new int[size];
        while (total < huge) {
            Arrays.fill(level, -1);
            level[0] = 0;
            queue[0] = 0;
            int tail = 1;
            for (int h = 0; h < tail; h++) {
                int u = queue[h];
                for (int e = head[u]; e >= 0; e = next[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        queue[tail++] = to[e];
                    }
            }
            if (size < 2 || level[1] < 0) break;
            System.arraycopy(head, 0, used, 0, size);
            int u = 0, length = 0;
            while (total < huge) {
                if (u == 1) {
                    long push = huge;
                    for (int k = 0; k < length; k++) push = Math.min(push, cap[path[k]]);
                    total += push;
                    int first = -1;
                    for (int k = 0; k < length; k++) {
                        cap[path[k]] -= push;
                        cap[path[k] ^ 1] += push;
                        if (first < 0 && cap[path[k]] == 0) first = k;
                    }
                    u = to[path[first] ^ 1];
                    length = first;
                    continue;
                }
                while (used[u] >= 0 && !(cap[used[u]] > 0 && level[to[used[u]]] == level[u] + 1)) used[u] = next[used[u]];
                if (used[u] >= 0) {
                    path[length++] = used[u];
                    u = to[used[u]];
                } else {
                    level[u] = -1;
                    if (length == 0) break;
                    u = to[path[--length] ^ 1];
                    used[u] = next[used[u]];
                }
            }
        }
        return total;
    }

    static int node(int i, int d, int days) {
        return d == 1 ? 0 : d == days + 1 ? 1 : 2 + i * (days - 1) + d - 2;
    }

    static long cheapestPlan(int n, int days, int[][] cost, int[][] rules, int[][] shares) {
        long huge = 1L << 50;
        int size = 2 + n * (days - 1);
        int most = 2 * days * (n + rules.length + shares.length) + 2;
        head = new int[size];
        Arrays.fill(head, -1);
        next = new int[most];
        to = new int[most];
        cap = new long[most];
        count = 0;
        for (int i = 0; i < n; i++)
            for (int d = 1; d <= days; d++)
                add(node(i, d, days), node(i, d + 1, days), cost[i][d - 1], huge);  // viz: chain
        for (int[] r : rules)
            for (int d = 1; d <= days; d++) {
                int target = d + r[2] <= days ? node(r[1] - 1, d + r[2], days) : 1;
                add(node(r[0] - 1, d, days), target, huge, 0);
            }
        for (int[] r : shares)
            for (int d = 2; d <= days; d++) add(node(r[0] - 1, d, days), node(r[1] - 1, d, days), r[2], r[2]);
        long total = run(size, huge);
        return total < huge ? total : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), days = in.nextInt(), a = in.nextInt(), s = in.nextInt();
        int[][] cost = new int[n][days];
        for (int i = 0; i < n; i++)
            for (int d = 0; d < days; d++) cost[i][d] = in.nextInt();
        int[][] rules = new int[a][3], shares = new int[s][3];
        for (int[] r : rules)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        for (int[] r : shares)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(cheapestPlan(n, days, cost, rules, shares));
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
