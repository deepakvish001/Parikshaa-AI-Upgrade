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
    // white and red are r x c, across is r x (c - 1), down is (r - 1) x c. Return the best total.
    static long mostApplause(int[][] white, int[][] red, int[][] across, int[][] down) {
        int r = white.length, c = white[0].length, end = r * c + 1;
        Net net = new Net(end + 1, 4 * r * c);
        long total = 0;
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                int node = i * c + j + 1;
                int w = white[i][j], v = red[i][j];
                if ((i + j) % 2 == 1) {
                    w = red[i][j];
                    v = white[i][j];
                }
                total += w + v;  // viz: cell
                net.add(0, node, w, 0);
                net.add(node, end, v, 0);
                if (j + 1 < c) {
                    total += across[i][j];
                    net.add(node, node + 1, across[i][j], across[i][j]);
                }
                if (i + 1 < r) {
                    total += down[i][j];
                    net.add(node, node + c, down[i][j], down[i][j]);
                }
            }
        return total - net.run(0, end);
    }

    static int[][] table(In in, int rows, int cols) throws IOException {
        int[][] t = new int[rows][cols];
        for (int[] row : t)
            for (int j = 0; j < cols; j++) row[j] = in.nextInt();
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] white = table(in, r, c);
        int[][] red = table(in, r, c);
        int[][] across = table(in, r, c - 1);
        int[][] down = table(in, r - 1, c);
        System.out.println(mostApplause(white, red, across, down));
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
