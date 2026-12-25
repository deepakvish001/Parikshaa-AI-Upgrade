import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] p, int x) {
        while (p[x] != x) x = p[x] = p[p[x]];
        return x;
    }

    static long countNewTunnels(int n, int[] a, int[] b) {
        int[] parent = new int[n + 1];
        int[] degree = new int[n + 1];
        for (int v = 0; v <= n; v++) parent[v] = v;
        for (int i = 0; i < a.length; i++) {
            degree[a[i]]++;
            degree[b[i]]++;
            int x = root(parent, a[i]), y = root(parent, b[i]);
            if (x != y) {
                parent[x] = y;  // viz: join
            }
        }
        long[][] count = new long[n + 1][2];
        int pieces = 0, first = 0, second = 0;
        long odd = 0, busy = 0;
        for (int v = 1; v <= n; v++) {
            if (degree[v] == 0) continue;
            int r = root(parent, v);
            if (count[r][0] + count[r][1] == 0) {
                pieces++;
                if (pieces == 1) first = r;
                else if (pieces == 2) second = r;
            }
            count[r][degree[v] % 2]++;
            odd += degree[v] % 2;
            busy++;
        }
        long N = n, every = N * (N - 1) / 2, idle = N - busy;
        if (pieces == 0) return every;
        if (pieces > 2 || odd > 4) return 0;
        if (pieces == 1) {
            long idlePairs = idle * (idle - 1) / 2;
            long touching = every - idlePairs;
            if (odd == 0) return touching;
            if (odd == 2) {
                long even = N - odd;
                return touching - (even * (even - 1) / 2 - idlePairs);
            }
            return odd * (odd - 1) / 2;
        }
        long[] g = count[first], h = count[second];
        long all = (g[0] + g[1]) * (h[0] + h[1]);
        if (odd == 0) return all;
        if (odd == 2) return all - g[0] * h[0];
        return g[1] * h[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countNewTunnels(n, a, b));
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
