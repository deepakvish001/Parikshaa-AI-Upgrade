import java.io.*;
import java.util.*;

public class Main {
    static class Net {
        int[] head, nxt, to, level, it, order;
        long[] cap;
        int used = 0;

        Net(int size, int calls) {
            head = new int[size];
            Arrays.fill(head, -1);
            level = new int[size];
            it = new int[size];
            order = new int[size];
            nxt = new int[2 * calls];
            to = new int[2 * calls];
            cap = new long[2 * calls];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            nxt[used] = head[u];
            head[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        boolean layers(int s, int t) {
            Arrays.fill(level, -1);
            level[s] = 0;
            order[0] = s;
            int size = 1;
            for (int k = 0; k < size; k++) {
                int u = order[k];
                for (int e = head[u]; e >= 0; e = nxt[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        order[size++] = to[e];
                    }
            }
            return level[t] >= 0;
        }

        long push(int u, int t, long most) {
            if (u == t) return most;
            for (; it[u] >= 0; it[u] = nxt[it[u]]) {
                int e = it[u], v = to[e];
                if (cap[e] > 0 && level[v] == level[u] + 1) {
                    long got = push(v, t, Math.min(most, cap[e]));
                    if (got > 0) {
                        cap[e] -= got;
                        cap[e ^ 1] += got;
                        return got;
                    }
                }
            }
            level[u] = -1;
            return 0;
        }

        long run(int s, int t) {
            long total = 0;
            while (layers(s, t)) {
                System.arraycopy(head, 0, it, 0, head.length);
                long got;
                while ((got = push(s, t, Long.MAX_VALUE)) > 0) total += got;
            }
            return total;
        }
    }
    static long p, q;

    // fee[i] belongs to actor i + 1; pairs holds {u, v, w}. Set p and q and return the actors.
    static List<Integer> bestGroup(int n, int[] fee, int[][] pairs) {
        long[] deg = new long[n + 1];
        p = 0;
        q = 0;
        for (int[] e : pairs) {
            deg[e[0]] += e[2];  // viz: pair
            deg[e[1]] += e[2];
            p += e[2];
        }
        for (int f : fee) q += f;
        while (true) {
            Net net = new Net(n + 2, n + pairs.length);
            long gain = 0;
            for (int v = 1; v <= n; v++) {
                long score = q * deg[v] - 2 * p * fee[v - 1];
                if (score > 0) {
                    net.add(0, v, score, 0);
                    gain += score;
                } else {
                    net.add(v, n + 1, -score, 0);
                }
            }
            for (int[] e : pairs) net.add(e[0], e[1], q * e[2], q * e[2]);
            gain -= net.run(0, n + 1);  // viz: cut
            if (gain == 0) {
                boolean[] reach = new boolean[n + 2];
                reach[n + 1] = true;
                List<Integer> order = new ArrayList<>();
                order.add(n + 1);
                for (int k = 0; k < order.size(); k++)
                    for (int e = net.head[order.get(k)]; e >= 0; e = net.nxt[e])
                        if (net.cap[e ^ 1] > 0 && !reach[net.to[e]]) {
                            reach[net.to[e]] = true;
                            order.add(net.to[e]);
                        }
                List<Integer> group = new ArrayList<>();
                for (int v = 1; v <= n; v++)
                    if (!reach[v]) group.add(v);
                long a = p, b = q;
                while (b != 0) {
                    long t = a % b;
                    a = b;
                    b = t;
                }
                p /= a;
                q /= a;
                return group;
            }
            net.layers(0, n + 1);
            p = 0;
            q = 0;
            for (int[] e : pairs)
                if (net.level[e[0]] >= 0 && net.level[e[1]] >= 0) p += e[2];
            for (int v = 1; v <= n; v++)
                if (net.level[v] >= 0) q += fee[v - 1];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] fee = new int[n];
        for (int i = 0; i < n; i++) fee[i] = in.nextInt();
        int[][] pairs = new int[m][3];
        for (int[] e : pairs)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        List<Integer> group = bestGroup(n, fee, pairs);
        System.out.println(p + " " + q);
        System.out.println(group.size());
        StringBuilder out = new StringBuilder();
        for (int v : group) out.append(out.length() > 0 ? " " : "").append(v);
        System.out.println(out);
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
