import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }

    // Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or an empty array.
    static int[] borderRing(int n, int[] u, int[] v, int[] f) {
        int m = u.length;
        List<ArrayList<Integer>> byFabric = new ArrayList<>(), ends = new ArrayList<>();
        for (int i = 0; i <= 40000; i++) byFabric.add(new ArrayList<>());
        for (int i = 0; i <= n; i++) ends.add(new ArrayList<>());
        for (int e = 0; e < m; e++) byFabric.get(f[e]).add(e);
        for (ArrayList<Integer> bucket : byFabric)
            for (int e : bucket) {
                ends.get(u[e]).add(2 * e);
                ends.get(v[e]).add(2 * e + 1);
            }
        int[] parent = new int[m], mate = new int[2 * m];
        for (int e = 0; e < m; e++) parent[e] = e;
        for (ArrayList<Integer> row : ends) {
            if (row.size() % 2 != 0) return new int[0];
            int half = row.size() / 2;
            for (int k = 0; k < half; k++) {
                int a = row.get(k), b = row.get(k + half);
                if (f[a >> 1] == f[b >> 1]) return new int[0];
                mate[a] = b;
                mate[b] = a;
                parent[root(parent, a >> 1)] = root(parent, b >> 1);  // viz: pair
            }
        }
        for (ArrayList<Integer> row : ends) {
            if (row.isEmpty()) continue;
            int a = row.get(0);
            for (int c : row) {
                if (root(parent, a >> 1) == root(parent, c >> 1)) continue;
                int b = mate[a], d = mate[c];
                int x = d, y = c;
                if (f[a >> 1] != f[c >> 1] && f[b >> 1] != f[d >> 1]) {
                    x = c;
                    y = d;
                }
                mate[a] = x;
                mate[x] = a;
                mate[b] = y;
                mate[y] = b;
                parent[root(parent, a >> 1)] = root(parent, c >> 1);  // viz: join
            }
        }
        for (int e = 0; e < m; e++)
            if (root(parent, e) != root(parent, 0)) return new int[0];
        int[] order = new int[m];
        int end = 0;
        for (int i = 0; i < m; i++) {
            order[i] = (end >> 1) + 1;
            end = mate[end ^ 1];
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] u = new int[m], v = new int[m], f = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            f[i] = in.nextInt();
        }
        int[] order = borderRing(n, u, v, f);
        StringBuilder out = new StringBuilder();
        if (order.length == 0) out.append(-1);
        for (int x : order) out.append(x).append(' ');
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
