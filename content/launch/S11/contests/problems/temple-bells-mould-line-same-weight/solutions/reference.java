import java.io.*;
import java.util.*;

public class Main {
    static int[] lft = new int[400000], rgt = new int[400000], num = new int[400000];
    static long[] tot = new long[400000];
    static int used = 1;

    static int addOne(int old, int lo, int hi, int at, int weight) {
        int now = used++;
        lft[now] = lft[old];
        rgt[now] = rgt[old];
        num[now] = num[old] + 1;
        tot[now] = tot[old] + weight;
        if (lo < hi) {
            int mid = (lo + hi) / 2;
            if (at <= mid) lft[now] = addOne(lft[old], lo, mid, at, weight);
            else rgt[now] = addOne(rgt[old], mid + 1, hi, at, weight);
        }
        return now;
    }

    // w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Each order is {u, v, a, b}.
    static long[] recastCost(int[] w, int[] parent, int[][] orders) {
        int n = w.length - 1;
        int[] values = Arrays.stream(w, 1, n + 1).sorted().distinct().toArray();
        int top = values.length - 1;
        int[] root = new int[n + 1], depth = new int[n + 1];
        int[][] up = new int[15][n + 1];
        for (int i = 1; i <= n; i++) {
            int f = parent[i];
            up[0][i] = f;
            for (int j = 1; j < 15; j++) up[j][i] = up[j - 1][up[j - 1][i]];
            depth[i] = depth[f] + 1;
            root[i] = addOne(root[f], 0, top, Arrays.binarySearch(values, w[i]), w[i]);
        }
        long[] costs = new long[orders.length];
        for (int t = 0; t < orders.length; t++) {
            int u = orders[t][0], v = orders[t][1];
            long a = orders[t][2], b = orders[t][3];
            int x = u, y = v;
            if (depth[x] < depth[y]) {
                x = v;
                y = u;
            }
            int gap = depth[x] - depth[y];
            for (int j = 0; j < 15; j++)
                if ((gap >> j & 1) != 0) x = up[j][x];
            if (x != y) {
                for (int j = 14; j >= 0; j--) {
                    if (up[j][x] != up[j][y]) {
                        x = up[j][x];
                        y = up[j][y];
                    }
                }
                x = parent[x];
            }
            int c = root[u], d = root[v], e = root[x], f = root[parent[x]];
            long m = num[c] + num[d] - num[e] - num[f];
            long total = tot[c] + tot[d] - tot[e] - tot[f];
            long k = (m * b + a + b - 1) / (a + b);  // viz: rank
            int lo = 0, hi = top;
            long below = 0, lowSum = 0;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                int here = num[lft[c]] + num[lft[d]] - num[lft[e]] - num[lft[f]];
                if (k <= here) {  // viz: walk
                    c = lft[c];
                    d = lft[d];
                    e = lft[e];
                    f = lft[f];
                    hi = mid;
                } else {
                    k -= here;
                    below += here;
                    lowSum += tot[lft[c]] + tot[lft[d]] - tot[lft[e]] - tot[lft[f]];
                    c = rgt[c];
                    d = rgt[d];
                    e = rgt[e];
                    f = rgt[f];
                    lo = mid + 1;
                }
            }
            long best = values[lo];
            costs[t] = a * (best * below - lowSum) + b * (total - lowSum - best * (m - below));
        }
        return costs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] w = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] orders = new int[q][4];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 4; j++) orders[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long cost : recastCost(w, parent, orders)) out.append(cost).append('\n');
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
