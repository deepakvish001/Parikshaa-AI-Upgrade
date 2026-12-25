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
    // lanes holds {u, v, lo, hi} with u < v. Return the fewest crews, or -1.
    static long fewestCrews(int n, int[][] lanes) {
        int source = 0, sink = n + 1;
        Net net = new Net(n + 2, lanes.length + n + 1);
        long[] owe = new long[n + 2];
        for (int[] l : lanes) {
            owe[l[0]] -= l[2];
            owe[l[1]] += l[2];  // viz: owe
            net.add(l[0], l[1], l[3] - l[2], 0);
        }
        long need = 0;
        for (int s = 1; s <= n; s++) {
            if (owe[s] > 0) {
                net.add(source, s, owe[s], 0);
                need += owe[s];
            } else if (owe[s] < 0) {
                net.add(s, sink, -owe[s], 0);
            }
        }
        int back = net.used;
        net.add(n, 1, 1000000000000L, 0);
        if (net.run(source, sink) < need) return -1;
        long first = net.cap[back + 1];
        net.cap[back] = 0;
        net.cap[back + 1] = 0;
        return first - net.run(n, 1);  // viz: less
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][4];
        for (int[] l : lanes)
            for (int i = 0; i < 4; i++) l[i] = in.nextInt();
        System.out.println(fewestCrews(n, lanes));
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
