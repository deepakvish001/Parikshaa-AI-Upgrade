import java.io.*;
import java.util.*;

public class Main {
    static int[] parentOf;

    static int root(int x) {
        while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
        return x;
    }

    // s[0] and c[0] belong to village 1. Return the smallest total cost.
    static long depotCost(int n, int m, int[] s, int[] c, int[] u, int[] v, int[] w) {
        parentOf = new int[n + 1];
        int[] low = new int[n + 1];
        boolean[] done = new boolean[n + 1];
        long[] roads = new long[m], demand = new long[n];
        for (int j = 1; j <= n; j++) {
            parentOf[j] = j;
            low[j] = c[j - 1];
            demand[j - 1] = (long) s[j - 1] * 100000 + j;
        }
        for (int i = 0; i < m; i++) roads[i] = (long) w[i] * 100000 + i;
        Arrays.sort(roads);
        Arrays.sort(demand);
        long total = 0;
        int e = 0;
        for (long key : demand) {
            int j = (int) (key % 100000);
            long limit = key / 100000;
            while (e < m && roads[e] / 100000 <= limit) {
                int i = (int) (roads[e++] % 100000);
                int a = root(u[i]), b = root(v[i]);
                if (a != b) {
                    parentOf[b] = a;
                    low[a] = Math.min(low[a], low[b]);
                    done[a] |= done[b];
                }
            }
            int r = root(j);  // viz: village
            if (!done[r]) {
                done[r] = true;
                total += low[r];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] s = new int[n], c = new int[n], u = new int[m], v = new int[m], w = new int[m];
        for (int j = 0; j < n; j++) s[j] = in.nextInt();
        for (int j = 0; j < n; j++) c[j] = in.nextInt();
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(depotCost(n, m, s, c, u, v, w));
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
