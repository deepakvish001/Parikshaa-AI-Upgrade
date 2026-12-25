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
    // doors holds {u, v, c}. Return the smallest total cost.
    static long cheapestSeparation(int n, int[][] doors, int a, int b, int x, int y) {
        long huge = 1000000000000000L;
        long best = 4 * huge;
        int[][] ends = {{x, y}, {y, x}};
        for (int[] pick : ends) {
            Net net = new Net(n + 2, doors.length + 4);
            for (int[] d : doors) net.add(d[0], d[1], d[2], d[2]);  // viz: door
            net.add(0, a, huge, 0);
            net.add(0, pick[0], huge, 0);
            net.add(b, n + 1, huge, 0);
            net.add(pick[1], n + 1, huge, 0);
            best = Math.min(best, net.run(0, n + 1));  // viz: side
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int a = in.nextInt(), b = in.nextInt(), x = in.nextInt(), y = in.nextInt();
        int[][] doors = new int[m][3];
        for (int[] d : doors)
            for (int i = 0; i < 3; i++) d[i] = in.nextInt();
        System.out.println(cheapestSeparation(n, doors, a, b, x, y));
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
