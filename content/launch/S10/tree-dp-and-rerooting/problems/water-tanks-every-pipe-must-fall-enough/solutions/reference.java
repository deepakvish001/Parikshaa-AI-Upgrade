import java.io.*;
import java.util.*;

public class Main {
    static long[] key;
    static int[] size, left, right, rank;

    // leftist max-heap: the result has the largest key on top
    static int join(int x, int y) {
        if (x == 0) return y;
        if (y == 0) return x;
        if (key[x] < key[y]) {
            int t = x;
            x = y;
            y = t;
        }
        right[x] = join(right[x], y);
        if (rank[left[x]] < rank[right[x]]) {
            int t = left[x];
            left[x] = right[x];
            right[x] = t;
        }
        rank[x] = rank[right[x]] + 1;
        return x;
    }

    // parent[i] and drop[i] are for tank i + 2; a[i] and w[i] for tank i + 1. Return the smallest cost.
    static long tankCost(int n, int[] a, int[] w, int[] parent, int[] drop) {
        long[] deep = new long[n + 1];
        for (int i = 2; i <= n; i++) deep[i] = deep[parent[i - 2]] + drop[i - 2];
        key = new long[n + 1];
        size = new int[n + 1];
        left = new int[n + 1];
        right = new int[n + 1];
        rank = new int[n + 1];
        int[] top = new int[n + 1];
        long total = 0;
        for (int v = n; v >= 1; v--) {
            long height = a[v - 1] + deep[v];
            key[v] = height;
            size[v] = 2 * w[v - 1];
            rank[v] = 1;
            int heap = join(top[v], v);
            int need = w[v - 1];
            while (need > 0) {
                int take = Math.min(need, size[heap]);
                total += take * (key[heap] - height);  // viz: cut
                need -= take;
                size[heap] -= take;
                if (size[heap] == 0) heap = join(left[heap], right[heap]);
            }
            if (v > 1) {
                int p = parent[v - 2];
                top[p] = join(top[p], heap);  // viz: give
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], w = new int[n], parent = new int[n - 1], drop = new int[n - 1];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) parent[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) drop[i] = in.nextInt();
        System.out.println(tankCost(n, a, w, parent, drop));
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
