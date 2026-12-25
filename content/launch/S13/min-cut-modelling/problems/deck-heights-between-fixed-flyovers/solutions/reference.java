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

    // height[1..n], -1 is free; each ramp is {u, v, up, down}. Return the smallest total.
    static long cheapestDecks(int n, int[] height, int[][] ramps) {
        final long INF = 1000000000000L;
        TreeSet<Integer> seen = new TreeSet<>();
        for (int i = 1; i <= n; i++) if (height[i] != -1) seen.add(height[i]);
        Integer[] built = seen.toArray(new Integer[0]);
        int s = 0, t = n + 1;
        long total = 0;
        for (int g = 1; g < built.length; g++) {
            int low = built[g - 1], high = built[g];
            Flow flow = new Flow(n + 2, n + ramps.length);
            for (int i = 1; i <= n; i++) {
                if (height[i] >= high) flow.add(s, i, INF, 0);
                else if (height[i] != -1) flow.add(i, t, INF, 0);
            }
            for (int[] r : ramps) flow.add(r[1], r[0], r[2], r[3]);
            long cost = flow.run(s, t);
            total += (high - low) * cost;  // viz: gap
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] height = new int[n + 1];
        for (int i = 1; i <= n; i++) height[i] = in.nextInt();
        int[][] ramps = new int[m][4];
        for (int[] r : ramps) for (int k = 0; k < 4; k++) r[k] = in.nextInt();
        System.out.println(cheapestDecks(n, height, ramps));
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
