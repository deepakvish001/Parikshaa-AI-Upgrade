import java.io.*;
import java.util.*;

public class Main {
    static final long BIG = 1000000000000L;
    static int[] first, next, to, level, pointer;
    static long[] cap;
    static int used;

    static void arc(int a, int b, long c) {
        to[used] = b;
        cap[used] = c;
        next[used] = first[a];
        first[a] = used++;
    }

    static void join(int a, int b, long forward, long backward) {
        arc(a, b, forward);
        arc(b, a, backward);
    }

    static long push(int a, long limit) {
        if (a == 1) return limit;
        while (pointer[a] >= 0) {
            int e = pointer[a], b = to[e];
            if (cap[e] > 0 && level[b] == level[a] + 1) {
                long got = push(b, Math.min(limit, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
            pointer[a] = next[e];
        }
        return 0;
    }

    // cost[i][j] is island i at level j + 1; each rule is {t, u, v, w}. Return the total or -1.
    static long leastTrouble(int n, int K, int[][] cost, int[][] rules) {
        int nodes = n * (K - 1) + 2, room = 2 * (n * K + rules.length * K) + 2;
        first = new int[nodes];
        level = new int[nodes];
        pointer = new int[nodes];
        next = new int[room];
        to = new int[room];
        cap = new long[room];
        used = 0;
        Arrays.fill(first, -1);
        for (int i = 0; i < n; i++)
            for (int k = 1; k <= K; k++) join(node(i, k, K), node(i, k + 1, K), cost[i][k - 1], BIG);
        for (int[] r : rules) {
            int t = r[0], u = r[1], v = r[2], w = r[3];
            if (t == 1)
                for (int k = 2; k <= K; k++) join(node(u - 1, k, K), node(v - 1, k, K), w, 0);
            else
                for (int k = Math.max(1, w + 2); k <= K; k++) join(node(u - 1, k, K), node(v - 1, k - w, K), BIG, 0);
        }
        long flow = 0;
        int[] queue = new int[nodes];
        while (flow < BIG) {
            Arrays.fill(level, -1);
            level[0] = 0;
            queue[0] = 0;
            int tail = 1;
            for (int head = 0; head < tail; head++)
                for (int e = first[queue[head]]; e >= 0; e = next[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[queue[head]] + 1;
                        queue[tail++] = to[e];
                    }
            if (level[1] < 0) break;
            for (int a = 0; a < nodes; a++) pointer[a] = first[a];  // viz: phase
            while (flow < BIG) {
                long got = push(0, BIG);
                if (got == 0) break;
                flow += got;  // viz: push
            }
        }
        return flow >= BIG ? -1 : flow;
    }

    static int node(int i, int k, int K) {
        return k == 1 ? 0 : k > K ? 1 : 2 + i * (K - 1) + k - 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), m = in.nextInt();
        int[][] cost = new int[n][K];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < K; j++) cost[i][j] = in.nextInt();
        int[][] rules = new int[m][4];
        for (int r = 0; r < m; r++)
            for (int j = 0; j < 4; j++) rules[r][j] = in.nextInt();
        System.out.println(leastTrouble(n, K, cost, rules));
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
