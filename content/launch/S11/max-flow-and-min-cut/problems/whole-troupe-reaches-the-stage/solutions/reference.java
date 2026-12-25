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

    // passages[i] = {u, v, c}. Return the earliest minute, or -1.
    static int minutesToStage(int n, int k, int[][] passages) {
        int limit = n + k;
        Net net = new Net(2 + n * (limit + 1), 1 + limit * (n + passages.length + 1));
        net.add(0, 2, k, 0);
        long sent = 0;
        for (int t = 1; t <= limit; t++) {
            int base = 2 + t * n;
            for (int r = 0; r < n; r++) net.add(base - n + r, base + r, k, 0);
            for (int[] p : passages) net.add(base - n + p[0] - 1, base + p[1] - 1, p[2], 0);
            net.add(base + n - 1, 1, k, 0);
            sent += net.flow(0, 1);  // viz: minute
            if (sent == k) return t;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] passages = new int[m][3];
        for (int[] p : passages)
            for (int j = 0; j < 3; j++) p[j] = in.nextInt();
        System.out.println(minutesToStage(n, k, passages));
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
