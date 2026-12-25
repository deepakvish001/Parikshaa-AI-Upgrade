import java.io.*;
import java.util.*;

public class Main {
    // trails[i] = {a, b}: a one-way trail from a to b. Return the number of pairs.
    static long countPairs(int n, int[][] trails) {
        int[] head = new int[n + 1], next = new int[trails.length + 1], to = new int[trails.length + 1];
        for (int i = 1; i <= trails.length; i++) {
            to[i] = trails[i - 1][1];
            next[i] = head[trails[i - 1][0]];
            head[trails[i - 1][0]] = i;
        }
        int[] order = new int[n + 1], low = new int[n + 1], zone = new int[n + 1], edge = new int[n + 1];
        int[] stk = new int[n + 1], path = new int[n + 1], level = new int[n + 1], cnt = new int[n + 1], q = new int[n + 1];
        int clock = 0, top = 0, zones = 0;
        long total = 0;
        for (int s = 1; s <= n; s++) {
            if (order[s] != 0) continue;
            order[s] = low[s] = ++clock;
            edge[s] = head[s];
            stk[top++] = s;
            int depth = 0;
            path[depth++] = s;
            while (depth > 0) {
                int u = path[depth - 1];
                if (edge[u] != 0) {
                    int v = to[edge[u]];
                    edge[u] = next[edge[u]];
                    if (order[v] == 0) {
                        order[v] = low[v] = ++clock;
                        edge[v] = head[v];
                        stk[top++] = v;
                        path[depth++] = v;
                    } else if (zone[v] == 0) {
                        low[u] = Math.min(low[u], order[v]);
                    }
                    continue;
                }
                depth--;
                if (depth > 0) low[path[depth - 1]] = Math.min(low[path[depth - 1]], low[u]);
                if (low[u] == order[u]) {
                    zones++;
                    int end = top;
                    int w;
                    do {
                        w = stk[--top];
                        zone[w] = zones;
                    } while (w != u);
                    if (end - top >= 2) total += inZone(zones, u, stk, top, end, head, next, to, zone, level, cnt, q);
                }
            }
        }
        return total;
    }
    static long inZone(int id, int root, int[] stk, int from, int end, int[] head, int[] next, int[] to, int[] zone, int[] level, int[] cnt, int[] q) {
        for (int i = from; i < end; i++) level[stk[i]] = -1;
        level[root] = 0;
        q[0] = root;
        int size = 1, g = 0;
        for (int i = 0; i < size; i++) {
            int u = q[i];
            for (int e = head[u]; e != 0; e = next[e]) {
                int v = to[e];
                if (zone[v] != id) continue;
                if (level[v] < 0) {
                    level[v] = level[u] + 1;
                    q[size++] = v;
                }
                g = gcd(g, Math.abs(level[u] + 1 - level[v]));  // viz: trail
            }
        }
        long total = 0;
        for (int i = from; i < end; i++) total += cnt[level[stk[i]] % g]++;
        for (int i = from; i < end; i++) cnt[level[stk[i]] % g] = 0;
        return total;
    }

    static int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] trails = new int[m][2];
        for (int i = 0; i < m; i++) {
            trails[i][0] = in.nextInt();
            trails[i][1] = in.nextInt();
        }
        System.out.println(countPairs(n, trails));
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
