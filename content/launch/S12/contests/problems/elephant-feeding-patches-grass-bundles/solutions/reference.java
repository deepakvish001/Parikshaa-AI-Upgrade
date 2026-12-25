import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to, cap, level, pointer;
    static int edges;

    static void half(int a, int b, int c) {
        to[edges] = b;
        cap[edges] = c;
        nxt[edges] = head[a];
        head[a] = edges++;
    }

    static void link(int a, int b, int there, int back) {
        half(a, b, there);
        half(b, a, back);
    }

    static int push(int at, int limit) {
        if (at == 1) return limit;
        for (; pointer[at] >= 0; pointer[at] = nxt[pointer[at]]) {
            int e = pointer[at];
            if (cap[e] > 0 && level[to[e]] == level[at] - 1) {
                int got = push(to[e], Math.min(limit, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
        }
        level[at] = -1;
        return 0;
    }

    static long run(int nodes) {
        long flow = 0;
        int[] order = new int[nodes];
        level = new int[nodes];
        pointer = new int[nodes];
        while (true) {
            Arrays.fill(level, -1);
            level[1] = 0;
            order[0] = 1;
            int count = 1;
            for (int h = 0; h < count; h++) {
                int at = order[h];
                for (int e = head[at]; e >= 0; e = nxt[e])
                    if (level[to[e]] < 0 && cap[e ^ 1] > 0) {
                        level[to[e]] = level[at] + 1;
                        order[count++] = to[e];
                    }
            }
            if (level[0] < 0) return flow;
            System.arraycopy(head, 0, pointer, 0, nodes);
            for (int got = push(0, 1000000000); got > 0; got = push(0, 1000000000)) flow += got;
        }
    }

    static long minCost(int R, int C, int K, int T, int W, int[][] cost) {
        int nodes = 2 + R * C * K, room = 2 * (R * C * (2 * K + 1) + 2 * R * C * (5 * K + 1));
        head = new int[nodes];
        nxt = new int[room];
        to = new int[room];
        cap = new int[room];
        edges = 0;
        Arrays.fill(head, -1);
        int shift = T - K;
        long base = 0;
        for (int p = 0; p < R * C; p++) {
            boolean black = (p / C + p % C) % 2 == 1;
            for (int x = 0; x <= K; x++) {
                int from = x == 0 ? 0 : 2 + p * K + x - 1;
                int target = x == K ? 1 : 2 + p * K + x;
                link(from, target, cost[p][black ? K - x : x], 0);
            }
            for (int t = 1; t < K; t++) link(2 + p * K + t, 2 + p * K + t - 1, 1000000000, 0);  // viz: patch
        }
        for (int p = 0; p < R * C; p++) {
            for (int side = 0; side < 2; side++) {
                if (side == 0 && p % C + 1 >= C) continue;
                if (side == 1 && p + C >= R * C) continue;
                int q = side == 0 ? p + 1 : p + C;
                boolean odd = (p / C + p % C) % 2 == 1;
                int a = odd ? q : p, b = odd ? p : q;  // viz: pair
                for (int t = -2 * K; t <= 3 * K; t++) {
                    int u = t <= 0 ? 0 : t > K ? 1 : 2 + a * K + t - 1;
                    int v = t - shift <= 0 ? 0 : t - shift > K ? 1 : 2 + b * K + t - shift - 1;
                    if (u == v) continue;
                    if (u < 2 && v < 2) base += W;
                    else link(u, v, W, W);
                }
            }
        }
        return base + run(nodes);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), K = in.nextInt(), T = in.nextInt(), W = in.nextInt();
        int[][] cost = new int[R * C][K + 1];
        for (int[] row : cost)
            for (int x = 0; x <= K; x++) row[x] = in.nextInt();
        System.out.println(minCost(R, C, K, T, W, cost));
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
