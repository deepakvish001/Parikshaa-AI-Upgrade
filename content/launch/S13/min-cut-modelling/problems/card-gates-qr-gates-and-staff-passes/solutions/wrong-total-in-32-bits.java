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

    // card[1..n], qr[1..n]; company j pays price[j] = {p, q, r} and uses stops[j]. Return the smallest sum.
    static long cheapestGates(int n, int[] card, int[] qr, int[][] price, int[][] stops) {
        int m = price.length, edges = 2 * n + m;
        for (int[] list : stops) edges += 2 * list.length;
        Flow flow = new Flow(n + 2 * m + 2, edges);
        int s = 0, t = n + 2 * m + 1;
        for (int i = 1; i <= n; i++) {
            flow.add(s, i, qr[i], 0);
            flow.add(i, t, card[i], 0);
        }
        int first = n + 1;
        for (int j = 0; j < m; j++) {
            int second = first + 1;
            flow.add(second, first, price[j][2], 0);
            for (int i : stops[j]) {
                flow.add(first, i, price[j][0], 0);
                flow.add(i, second, price[j][1], 0);  // viz: stop
            }
            first += 2;
        }
        return (int) flow.run(s, t);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] card = new int[n + 1], qr = new int[n + 1];
        for (int i = 1; i <= n; i++) card[i] = in.nextInt();
        for (int i = 1; i <= n; i++) qr[i] = in.nextInt();
        int[][] price = new int[m][3], stops = new int[m][];
        for (int j = 0; j < m; j++) {
            for (int x = 0; x < 3; x++) price[j][x] = in.nextInt();
            stops[j] = new int[in.nextInt()];
            for (int x = 0; x < stops[j].length; x++) stops[j][x] = in.nextInt();
        }
        System.out.println(cheapestGates(n, card, qr, price, stops));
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
