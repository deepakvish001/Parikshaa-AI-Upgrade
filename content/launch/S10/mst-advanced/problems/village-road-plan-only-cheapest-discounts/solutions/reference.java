import java.io.*;
import java.util.*;

public class Main {
    static int[] jumpTo;

    static int root(int x) {
        while (jumpTo[x] != x) x = jumpTo[x] = jumpTo[jumpTo[x]];
        return x;
    }

    // the first n - 1 roads are the plan. Return the smallest total lowering.
    static long discountTotal(int n, int m, int[] u, int[] v, int[] w) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], id = new int[2 * n];
        Arrays.fill(head, -1);
        int k = 0;
        for (int i = 0; i < n - 1; i++) {
            to[k] = v[i]; id[k] = i; next[k] = head[u[i]]; head[u[i]] = k++;
            to[k] = u[i]; id[k] = i; next[k] = head[v[i]]; head[v[i]] = k++;
        }
        int[] up = new int[n + 1], depth = new int[n + 1], cost = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int h = 0; h < size; h++) {
            int x = order[h];
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                if (y != up[x]) {
                    up[y] = x;
                    depth[y] = depth[x] + 1;
                    cost[y] = w[id[e]];
                    order[size++] = y;
                }
            }
        }
        jumpTo = new int[n + 1];
        for (int i = 0; i <= n; i++) jumpTo[i] = i;
        long[] extra = new long[m - n + 1];
        for (int i = n - 1; i < m; i++) extra[i - n + 1] = (long) w[i] * 100000 + i;
        Arrays.sort(extra);
        long total = 0;
        for (long key : extra) {
            int i = (int) (key % 100000), price = w[i];
            int a = root(u[i]), b = root(v[i]);
            while (a != b) {
                if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
                total += Math.max(0, cost[a] - price + 1);  // viz: cover
                jumpTo[a] = up[a];
                a = root(a);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(discountTotal(n, m, u, v, w));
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
