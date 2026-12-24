import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static int link(int[] parent, int a, int b) {
        int ra = root(parent, a), rb = root(parent, b);
        if (ra == rb) return 0;
        parent[ra] = rb;
        return 1;
    }

    // orders[i] is {t, a, b}. Return {pieces laid, networks} after each order.
    static int[][] towerOrders(int n, int[][] orders) {
        int[] parent = new int[n + 1];
        int[] after = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            after[i] = i;
        }
        int networks = n;
        int[][] answers = new int[orders.length][2];
        for (int i = 0; i < orders.length; i++) {
            int t = orders[i][0], a = orders[i][1], b = orders[i][2];
            int laid = 0;
            if (t == 1) {
                for (int gap = root(after, a); gap < b; gap = root(after, gap + 1)) {
                    laid++;
                    networks -= link(parent, gap, gap + 1);
                    after[gap] = gap + 1;
                }
            } else {
                networks -= link(parent, a, b);
            }
            answers[i] = new int[] {laid, networks};  // viz: order
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] orders = new int[q][3];
        for (int[] e : orders) for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] row : towerOrders(n, orders)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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
