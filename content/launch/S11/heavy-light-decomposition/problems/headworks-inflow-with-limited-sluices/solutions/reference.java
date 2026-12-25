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
    static long[] plus, roof;
    static int[] bottom;

    static void pull(int i) {
        plus[i] = plus[2 * i] + plus[2 * i + 1];
        roof[i] = Math.min(roof[2 * i], roof[2 * i + 1] + plus[2 * i]);
    }

    static long outflow(Hld h, int v) {
        int[] early = new int[64];
        int count = 0;
        long y = 0;
        int left = h.pos[v] + base, right = h.pos[bottom[h.top[v]]] + base + 1;
        for (; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) early[count++] = left++;
            if ((right & 1) == 1) {
                --right;
                y = Math.min(roof[right], y + plus[right]);
            }
        }
        while (count > 0) {
            int i = early[--count];
            y = Math.min(roof[i], y + plus[i]);
        }
        return y;
    }

    // parent[v] for v = 2..n, spring and cap for v = 1..n. Each query is {1, v, x}, {2, v, x} or {3, v, 0}.
    static List<Long> sluiceOutflow(int n, int[] parent, long[] spring, long[] cap, long[][] queries) {
        Hld h = new Hld(n, parent);
        base = 1;
        while (base <= n) base *= 2;
        plus = new long[2 * base];
        roof = new long[2 * base];
        Arrays.fill(roof, 1000000000000000000L);
        long[] light = new long[n + 1], arriving = new long[n + 1], value = new long[n + 1];
        bottom = new int[n + 1];
        for (int v = 1; v <= n; v++) bottom[h.top[v]] = v;
        for (int v = n; v > 0; v--) {
            long out = Math.min(cap[v], spring[v] + arriving[v]);
            arriving[h.par[v]] += out;
            if (h.top[v] == v) {
                value[v] = out;
                light[h.par[v]] += out;
            }
        }
        for (int v = 1; v <= n; v++) {
            plus[base + h.pos[v]] = spring[v] + light[v];
            roof[base + h.pos[v]] = cap[v];
        }
        for (int i = base - 1; i > 0; i--) pull(i);
        List<Long> answers = new ArrayList<>();
        for (long[] query : queries) {
            int v = (int) query[1];
            if (query[0] == 3) {
                answers.add(outflow(h, v));  // viz: ask
                continue;
            }
            if (query[0] == 1) spring[v] = query[2];
            else cap[v] = query[2];
            while (v > 0) {
                int i = base + h.pos[v];
                plus[i] = spring[v] + light[v];
                roof[i] = cap[v];
                for (i >>= 1; i > 0; i >>= 1) pull(i);
                int head = h.top[v];
                long now = outflow(h, head), change = now - value[head];
                value[head] = now;
                v = h.par[head];
                if (change == 0) break;
                light[v] += change;
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        long[] spring = new long[n + 1], cap = new long[n + 1];
        for (int i = 1; i <= n; i++) spring[i] = in.nextLong();
        for (int i = 1; i <= n; i++) cap[i] = in.nextLong();
        long[][] queries = new long[q][3];
        for (long[] query : queries) {
            query[0] = in.nextLong();
            query[1] = in.nextLong();
            if (query[0] < 3) query[2] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : sluiceOutflow(n, parent, spring, cap, queries)) out.append(answer).append('\n');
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
