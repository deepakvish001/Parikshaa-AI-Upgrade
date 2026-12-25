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

    // timer[1..n], smart[1..n]; signals[c] and price[c] describe corridor c. Return the smallest total.
    static long cheapestSetup(int n, long[] timer, long[] smart, int[][] signals, long[][] price) {
        long[] own = smart.clone();
        long base = 0;
        int edges = n;
        List<long[]> bends = new ArrayList<>();
        for (int c = 0; c < signals.length; c++) {
            int z = signals[c].length;
            base += price[c][0];
            long slope = Math.max(0, price[c][z] - price[c][z - 1]);
            for (int v : signals[c]) own[v] += slope;
            for (int j = 1; j < z; j++) {
                long w = 2 * price[c][j] - price[c][j - 1] - price[c][j + 1];
                if (w > 0) {
                    bends.add(new long[] {c, j, w});  // viz: bend
                    edges += z + 1;
                }
            }
        }
        int s = 0, t = n + 1;
        Flow flow = new Flow(n + 2 + bends.size(), edges);
        for (int v = 1; v <= n; v++) {
            long low = Math.min(timer[v], own[v]);
            base += low;
            if (timer[v] > low) flow.add(s, v, timer[v] - low, 0);
            else if (own[v] > low) flow.add(v, t, own[v] - low, 0);
        }
        int helper = n + 2;
        for (long[] b : bends) {
            flow.add(helper, t, b[1] * b[2], 0);
            for (int v : signals[(int) b[0]]) flow.add(v, helper, b[2], 0);
            helper++;
        }
        return base + flow.run(s, t);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] timer = new long[n + 1], smart = new long[n + 1];
        for (int i = 1; i <= n; i++) timer[i] = in.nextInt();
        for (int i = 1; i <= n; i++) smart[i] = in.nextInt();
        int[][] signals = new int[q][];
        long[][] price = new long[q][];
        for (int c = 0; c < q; c++) {
            int z = in.nextInt();
            signals[c] = new int[z];
            price[c] = new long[z + 1];
            for (int i = 0; i < z; i++) signals[c][i] = in.nextInt();
            for (int i = 0; i <= z; i++) price[c][i] = in.nextInt();
        }
        System.out.println(cheapestSetup(n, timer, smart, signals, price));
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
