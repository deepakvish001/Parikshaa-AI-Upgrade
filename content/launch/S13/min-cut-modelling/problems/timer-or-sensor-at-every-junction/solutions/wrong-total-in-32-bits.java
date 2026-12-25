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

    // timer[1..n], sensor[1..n]; each road is {u, v, kind, w}. Return the smallest total.
    static long cheapestSignals(int n, int[] timer, int[] sensor, int[][] roads) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] r : roads) {
            near.get(r[0]).add(new int[] {r[1], r[2]});
            near.get(r[1]).add(new int[] {r[0], r[2]});
        }
        int[] mark = new int[n + 1];
        Arrays.fill(mark, -1);
        int[] stack = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            if (mark[start] != -1) continue;
            mark[start] = 0;
            int top = 0;
            stack[top++] = start;
            while (top > 0) {
                int u = stack[--top];
                for (int[] road : near.get(u)) {
                    int v = road[0], kind = road[1];
                    if (mark[v] == -1) {
                        mark[v] = mark[u] ^ kind;  // viz: mark
                        stack[top++] = v;
                    }
                }
            }
        }
        Flow flow = new Flow(n + 2, 2 * n + roads.length);
        int s = 0, t = n + 1;
        for (int i = 1; i <= n; i++) {
            boolean swapped = mark[i] == 1;
            flow.add(s, i, swapped ? timer[i] : sensor[i], 0);
            flow.add(i, t, swapped ? sensor[i] : timer[i], 0);
        }
        for (int[] r : roads) flow.add(r[0], r[1], r[3], r[3]);
        return (int) flow.run(s, t);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] timer = new int[n + 1], sensor = new int[n + 1];
        for (int i = 1; i <= n; i++) timer[i] = in.nextInt();
        for (int i = 1; i <= n; i++) sensor[i] = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads) for (int k = 0; k < 4; k++) r[k] = in.nextInt();
        System.out.println(cheapestSignals(n, timer, sensor, roads));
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
