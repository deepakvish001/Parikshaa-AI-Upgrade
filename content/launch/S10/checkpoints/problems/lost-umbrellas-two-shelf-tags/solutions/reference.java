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
    // Umbrella i goes to shelf a[i] or b[i]. Return the number of ways modulo 1000000007.
    static long countPlacings(int m, int[] a, int[] b) {
        int[] parent = new int[m + 1], shelves = new int[m + 1], items = new int[m + 1];
        boolean[] selfed = new boolean[m + 1];
        for (int v = 0; v <= m; v++) {
            parent[v] = v;
            shelves[v] = 1;
        }
        for (int i = 0; i < a.length; i++) {
            int x = root(parent, a[i]), y = root(parent, b[i]);
            if (x != y) {
                if (shelves[x] < shelves[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                parent[y] = x;
                shelves[x] += shelves[y];
                items[x] += items[y];
                selfed[x] |= selfed[y];
            }
            items[x] += 1;  // viz: add
            if (a[i] == b[i]) selfed[x] = true;
        }
        long ways = 1;
        for (int v = 1; v <= m; v++) {
            if (root(parent, v) != v) continue;
            if (items[v] > shelves[v]) return 0;
            if (items[v] < shelves[v]) ways = ways * shelves[v] % 1000000007;
            else if (!selfed[v]) ways = ways * 2 % 1000000007;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(countPlacings(m, a, b));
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
