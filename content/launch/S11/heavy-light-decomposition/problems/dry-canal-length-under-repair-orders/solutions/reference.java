import java.io.*;
import java.util.*;

public class Main {
    static class Hld {
        int[] par, sz, heavy, dep, top, pos;

        Hld(int n, int[] parent) {
            par = parent;
            sz = new int[n + 1];
            heavy = new int[n + 1];
            dep = new int[n + 1];
            top = new int[n + 1];
            pos = new int[n + 1];
            for (int v = 1; v <= n; v++) sz[v] = 1;
            for (int v = n; v > 1; v--) {
                int p = par[v];
                sz[p] += sz[v];
                if (sz[v] > sz[heavy[p]]) heavy[p] = v;
            }
            int[] room = new int[n + 1];
            top[1] = 1;
            pos[1] = 1;
            room[1] = 2 + sz[heavy[1]];
            for (int v = 2; v <= n; v++) {
                int p = par[v];
                dep[v] = dep[p] + 1;
                if (heavy[p] == v) {
                    pos[v] = pos[p] + 1;
                    top[v] = top[p];
                } else {
                    pos[v] = room[p];
                    room[p] += sz[v];
                    top[v] = v;
                }
                room[v] = pos[v] + 1 + sz[heavy[v]];
            }
        }

        int meet(int u, int v) {
            while (top[u] != top[v]) {
                if (dep[top[u]] < dep[top[v]]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                u = par[top[u]];
            }
            return dep[u] < dep[v] ? u : v;
        }
    }

    static int base;
    static long[] full, value;
    static int[] cover;

    static void settle(int i) {
        if (cover[i] > 0) value[i] = full[i];
        else if (i < base) value[i] = value[2 * i] + value[2 * i + 1];
        else value[i] = 0;
    }

    static void change(int low, int high, int delta) {
        if (low > high) return;
        for (int left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) {
                cover[left] += delta;
                settle(left++);
            }
            if ((right & 1) == 1) {
                cover[--right] += delta;
                settle(right);
            }
        }
        for (int i = (low + base) >> 1; i > 0; i >>= 1) settle(i);
        for (int i = (high + base) >> 1; i > 0; i >>= 1) settle(i);
    }

    // parent[i] and length[i] for i = 2..n. Each event is {1, a, b} or {2, t, 0}.
    static long[] closedLength(int n, int[] parent, int[] length, int[][] events) {
        Hld h = new Hld(n, parent);
        base = 1;
        while (base <= n) base *= 2;
        full = new long[2 * base];
        value = new long[2 * base];
        cover = new int[2 * base];
        for (int v = 2; v <= n; v++) full[base + h.pos[v]] = length[v];
        for (int i = base - 1; i > 0; i--) full[i] = full[2 * i] + full[2 * i + 1];
        List<List<int[]>> orders = new ArrayList<>();
        long[] answers = new long[events.length];
        for (int k = 0; k < events.length; k++) {
            int delta = 1, number;
            if (events[k][0] == 1) {
                int u = events[k][1], v = events[k][2];
                List<int[]> blocks = new ArrayList<>();
                while (h.top[u] != h.top[v]) {
                    if (h.dep[h.top[u]] < h.dep[h.top[v]]) {
                        int t = u;
                        u = v;
                        v = t;
                    }
                    blocks.add(new int[] {h.pos[h.top[u]], h.pos[u]});
                    u = h.par[h.top[u]];
                }
                if (h.dep[u] > h.dep[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                blocks.add(new int[] {h.pos[u] + 1, h.pos[v]});
                orders.add(blocks);
                number = orders.size() - 1;
            } else {
                number = events[k][1] - 1;
                delta = -1;
            }
            for (int[] block : orders.get(number)) change(block[0], block[1], delta);
            answers[k] = value[1];  // viz: event
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] event : events) {
            event[0] = in.nextInt();
            event[1] = in.nextInt();
            if (event[0] == 1) event[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : closedLength(n, parent, length, events)) out.append(answer).append('\n');
        System.out.print(out);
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
