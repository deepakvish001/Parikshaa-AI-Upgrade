import java.io.*;
import java.util.*;

public class Main {
    static class Flow {
        int[] first, next, to;
        long[] cap;
        int used = 0;

        Flow(int n, int edges) {
            first = new int[n];
            Arrays.fill(first, -1);
            next = new int[2 * edges];
            to = new int[2 * edges];
            cap = new long[2 * edges];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            next[used] = first[u];
            first[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        long run(int s, int t) {
            int n = first.length;
            int[] level = new int[n], line = new int[n], path = new int[n];
            long total = 0;
            while (true) {
                Arrays.fill(level, -1);
                level[s] = 0;
                line[0] = s;
                int tail = 1;
                for (int i = 0; i < tail && level[t] < 0; i++) {
                    int u = line[i];
                    for (int e = first[u]; e != -1; e = next[e]) {
                        if (cap[e] > 0 && level[to[e]] < 0) {
                            level[to[e]] = level[u] + 1;
                            line[tail++] = to[e];
                        }
                    }
                }
                if (level[t] < 0) return total;
                int[] at = first.clone();
                int len = 0, u = s;
                while (true) {
                    if (u == t) {
                        long push = Long.MAX_VALUE;
                        for (int i = 0; i < len; i++) push = Math.min(push, cap[path[i]]);
                        total += push;
                        int cut = 0;
                        for (int i = len - 1; i >= 0; i--) {
                            cap[path[i]] -= push;
                            cap[path[i] ^ 1] += push;
                            if (cap[path[i]] == 0) cut = i;
                        }
                        u = to[path[cut] ^ 1];
                        len = cut;
                        continue;
                    }
                    int e = at[u];
                    while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = next[e];
                    at[u] = e;
                    if (e != -1) {
                        path[len++] = e;
                        u = to[e];
                    } else if (len == 0) {
                        break;
                    } else {
                        level[u] = -1;
                        u = to[path[--len] ^ 1];
                    }
                }
            }
        }
    }

    // cost[i] = {a, b}; busy: {u, v, p}; rules: {u, v, q}; junctions are 0..n-1. Return the smallest total.
    static long cheapestDuty(int[][] cost, int[][] busy, int[][] rules) {
        int n = cost.length, s = 2 * n, t = 2 * n + 1;
        Flow flow = new Flow(2 * n + 2, 3 * n + 2 * busy.length + 2 * rules.length);
        // node i on the side of s: one team; node n + i on the side of t: one team
        for (int i = 0; i < n; i++) {
            int first = cost[i][0], second = cost[i][1];
            flow.add(i, t, first, 0);
            flow.add(s, n + i, first, 0);
            flow.add(i, n + i, second - first, 0);  // viz: junction
        }
        for (int[] e : busy) {
            flow.add(n + e[1], e[0], e[2], 0);
            flow.add(n + e[0], e[1], e[2], 0);
        }
        for (int[] e : rules) {
            flow.add(e[1], e[0], e[2], 0);
            flow.add(n + e[0], n + e[1], e[2], 0);
        }
        return flow.run(s, t);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        int[][] cost = new int[n][];
        for (int i = 0; i < n; i++) cost[i] = new int[] {in.nextInt(), in.nextInt()};
        int[][] busy = new int[m][], rules = new int[r][];
        for (int i = 0; i < m; i++) busy[i] = new int[] {in.nextInt() - 1, in.nextInt() - 1, in.nextInt()};
        for (int i = 0; i < r; i++) rules[i] = new int[] {in.nextInt() - 1, in.nextInt() - 1, in.nextInt()};
        System.out.println(cheapestDuty(cost, busy, rules));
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
