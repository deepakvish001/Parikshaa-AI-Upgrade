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

    // needs[t] = {play, prop, hire}, numbered from 1. Return the largest profit.
    static long bestProfit(int[] fee, int[] price, int[][] needs) {
        int n = fee.length, m = price.length, sink = n + m + 1;
        Net net = new Net(n + m + 2, n + m + needs.length);
        long total = 0;
        for (int i = 0; i < n; i++) {
            net.add(0, 1 + i, fee[i], 0);
            total += fee[i];
        }
        for (int j = 0; j < m; j++) net.add(1 + n + j, sink, price[j], 0);
        for (int[] need : needs) {
            net.add(need[0], n + need[1], need[2], 0);  // viz: need
        }
        return total - net.flow(0, sink);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] fee = new int[n], price = new int[m];
        int[][] needs = new int[k][3];
        for (int i = 0; i < n; i++) fee[i] = in.nextInt();
        for (int j = 0; j < m; j++) price[j] = in.nextInt();
        for (int[] t : needs)
            for (int x = 0; x < 3; x++) t[x] = in.nextInt();
        System.out.println(bestProfit(fee, price, needs));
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
