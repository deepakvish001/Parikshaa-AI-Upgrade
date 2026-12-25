import java.io.*;
import java.util.*;

public class Main {
    static class Net {
        int[] head, nx, to, level;
        long[] cap;
        int m = 0;

        Net(int n, int edges) {
            head = new int[n];
            java.util.Arrays.fill(head, -1);
            level = new int[n];
            nx = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void arc(int u, int v, long c) {
            nx[m] = head[u];
            head[u] = m;
            to[m] = v;
            cap[m++] = c;
        }

        int add(int u, int v, long c, long back) {
            arc(u, v, c);
            arc(v, u, back);
            return m - 2;
        }

        long flow(int s, int t) {
            long total = 0;
            int n = head.length;
            int[] q = new int[n], path = new int[n], it = new int[n];
            while (true) {
                java.util.Arrays.fill(level, -1);
                level[s] = 0;
                q[0] = s;
                for (int h = 0, size = 1; h < size; h++)
                    for (int e = head[q[h]]; e >= 0; e = nx[e])
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[q[h]] + 1;
                            q[size++] = to[e];
                        }
                if (level[t] < 0) return total;
                System.arraycopy(head, 0, it, 0, n);
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long f = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) f = Math.min(f, cap[path[i]]);
                        for (int i = 0; i < len; i++) {
                            cap[path[i]] -= f;
                            cap[path[i] ^ 1] += f;
                        }
                        total += f;
                        len = 0;
                        u = s;
                        continue;
                    }
                    int e = it[u];
                    while (e >= 0 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nx[e];
                    it[u] = e;
                    if (e >= 0) {
                        path[len++] = e;
                        u = to[e];
                    } else if (u == s) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                        it[u] = nx[it[u]];
                    }
                }
            }
        }
    }

    // cost[i][t] is for actor i and slot t (from 0); pairs[j] = {u, v, w}, actors from 1.
    static long cheapestSchedule(int[][] cost, int[][] pairs) {
        int n = cost.length, k = cost[0].length;
        Net net = new Net(2 + n * (k - 1), n * k + pairs.length * (k - 1));
        for (int i = 0; i < n; i++) {
            int first = 2 + i * (k - 1);
            net.add(0, first, cost[i][0], 0);  // viz: chain
            for (int t = 1; t < k - 1; t++) net.add(first + t - 1, first + t, cost[i][t], 1000000000000L);  // viz: next
            net.add(first + k - 2, 1, cost[i][k - 1], 0);
        }
        for (int[] p : pairs)
            for (int t = 0; t < k - 1; t++) {
                int a = 2 + (p[0] - 1) * (k - 1) + t, b = 2 + (p[1] - 1) * (k - 1) + t;
                net.add(a, b, p[2], p[2]);
            }
        return net.flow(0, 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[][] cost = new int[n][k], pairs = new int[m][3];
        for (int[] row : cost)
            for (int t = 0; t < k; t++) row[t] = in.nextInt();
        for (int[] p : pairs)
            for (int j = 0; j < 3; j++) p[j] = in.nextInt();
        System.out.println(cheapestSchedule(cost, pairs));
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
