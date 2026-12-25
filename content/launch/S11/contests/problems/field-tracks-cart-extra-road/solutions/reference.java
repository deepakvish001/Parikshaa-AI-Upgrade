import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int v) {
        while (parent[v] != v) {
            parent[v] = parent[parent[v]];
            v = parent[v];
        }
        return v;
    }

    // Kilns are 1..n, x[0] belongs to kiln 1. Track j joins a[j] and b[j].
    static long extraRoad(int n, int m, int s, int[] x, int[] a, int[] b) {
        int[] parent = new int[n + 1];
        int[] degree = new int[n + 1];
        for (int v = 0; v <= n; v++) parent[v] = v;
        for (int j = 0; j < m; j++) {
            degree[a[j]]++;
            degree[b[j]]++;
            parent[root(parent, a[j])] = root(parent, b[j]);
        }
        int[] need = new int[n];
        int count = 0;
        for (int v = 1; v <= n; v++)
            if (degree[v] > 0 || v == s) need[count++] = v;
        long total = 0;
        int odd = 0;
        List<int[]> spare = new ArrayList<>();
        for (int i = 0; i + 1 < count; i++) {
            int u = need[i], v = need[i + 1];
            odd += degree[u] % 2;
            int gap = x[v - 1] - x[u - 1];
            if (odd % 2 == 1) {
                total += gap;  // viz: once
                parent[root(parent, u)] = root(parent, v);
            } else {
                spare.add(new int[] {gap, u, v});  // viz: later
            }
        }
        spare.sort((p, q) -> Integer.compare(p[0], q[0]));
        for (int[] e : spare) {
            if (root(parent, e[1]) != root(parent, e[2])) {
                parent[root(parent, e[1])] = root(parent, e[2]);
                total += 2L * e[0];  // viz: twice
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[] x = new int[n];
        int[] a = new int[m];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        System.out.println(extraRoad(n, m, s, x, a, b));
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
