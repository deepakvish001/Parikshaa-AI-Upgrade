import java.io.*;
import java.util.*;

public class Main {
    static int[] head = new int[1700], next = new int[40000], to = new int[40000], cap = new int[40000], level = new int[1700], pointer = new int[1700];
    static int edges = 0;

    static void arc(int a, int b, int c) {
        to[edges] = b;
        cap[edges] = c;
        next[edges] = head[a];
        head[a] = edges++;
    }

    static void add(int a, int b, int c) {
        arc(a, b, c);
        arc(b, a, 0);
    }

    static int push(int u, int sink, int limit) {
        if (u == sink) return limit;
        for (; pointer[u] >= 0; pointer[u] = next[pointer[u]]) {
            int e = pointer[u];
            if (cap[e] > 0 && level[to[e]] == level[u] + 1) {
                int sent = push(to[e], sink, Math.min(limit, cap[e]));
                if (sent > 0) {
                    cap[e] -= sent;
                    cap[e ^ 1] += sent;
                    return sent;
                }
            }
        }
        return 0;
    }

    static long maxFlow(int n, int source, int sink) {
        long total = 0;
        int[] order = new int[n];
        while (true) {
            Arrays.fill(level, -1);
            level[source] = 0;
            order[0] = source;
            int size = 1;
            for (int k = 0; k < size; k++)
                for (int e = head[order[k]]; e >= 0; e = next[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[order[k]] + 1;
                        order[size++] = to[e];
                    }
            if (level[sink] < 0) return total;
            System.arraycopy(head, 0, pointer, 0, n);
            int sent;
            while ((sent = push(source, sink, Integer.MAX_VALUE)) > 0) total += sent;
        }
    }

    // return the largest score over all sets of on cells
    static long bestScore(int h, int w, int P, int Q, int[][] v) {
        int source = h * w, sink = h * w + 1;
        Arrays.fill(head, -1);
        long constant = 0;
        int[] cost = new int[h * w];
        for (int r = 0; r < h; r++)
            for (int c = 0; c < w; c++) {
                int here = r * w + c;
                boolean black = (r + c) % 2 == 1;
                if (black) {
                    constant -= v[r][c];
                    cost[here] += v[r][c];
                } else {
                    cost[here] -= v[r][c];
                }
                int[][] side = {{r, c + 1}, {r + 1, c}};
                for (int[] s : side)
                    if (s[0] < h && s[1] < w) {
                        int there = s[0] * w + s[1];  // viz: side
                        if (black) add(there, here, P);
                        else add(here, there, P);
                    }
                for (int y = c - 1; y <= c + 1; y += 2)
                    if (r + 1 < h && y >= 0 && y < w) {
                        int there = (r + 1) * w + y;  // viz: corner
                        if (black) {
                            constant -= Q;
                            cost[here] += Q;
                            add(there, here, Q);
                        } else {
                            cost[here] -= Q;
                            add(here, there, Q);
                        }
                    }
            }
        for (int here = 0; here < h * w; here++) {
            if (cost[here] > 0) {
                add(here, sink, cost[here]);
            } else {
                constant += cost[here];
                add(source, here, -cost[here]);
            }
        }
        return -(constant + maxFlow(h * w + 2, source, sink));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), P = in.nextInt(), Q = in.nextInt();
        int[][] v = new int[h][w];
        for (int r = 0; r < h; r++)
            for (int c = 0; c < w; c++) v[r][c] = in.nextInt();
        System.out.println(bestScore(h, w, P, Q, v));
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
