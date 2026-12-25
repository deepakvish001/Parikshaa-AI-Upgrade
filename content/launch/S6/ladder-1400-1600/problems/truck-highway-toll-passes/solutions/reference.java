import java.io.*;
import java.util.*;

public class Main {
    // parent[i], toll[i], price[i] are for towns 2..n. trips[j] is {u, v}.
    static long cheapestTolls(int n, int k, int[] parent, int[] toll, int[] price, int[][] trips) {
        int[] sz = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1], mark = new int[n + 1];
        java.util.Arrays.fill(sz, 1);
        java.util.Arrays.fill(head, 1);
        for (int i = n; i >= 2; i--) {
            int p = parent[i];
            sz[p] += sz[i];
            if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
        }
        for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
        for (int[] trip : trips) {
            int a = trip[0], b = trip[1];
            while (head[a] != head[b]) {
                if (head[a] > head[b]) a = parent[head[a]];
                else b = parent[head[b]];
            }
            mark[trip[0]]++;
            mark[trip[1]]++;
            mark[Math.min(a, b)] -= 2;
        }
        long total = 0;
        long[] savings = new long[n - 1];
        for (int i = n; i >= 2; i--) {
            mark[parent[i]] += mark[i];
            long pay = (long) mark[i] * toll[i];
            total += pay;
            savings[i - 2] = Math.max(0L, pay - price[i]);  // viz: road
        }
        java.util.Arrays.sort(savings);
        for (int j = 0; j < k; j++) total -= savings[n - 2 - j];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int k = in.nextInt();
        int[] parent = new int[n + 1], toll = new int[n + 1], price = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            toll[i] = in.nextInt();
            price[i] = in.nextInt();
        }
        int[][] trips = new int[q][2];
        for (int j = 0; j < q; j++) {
            trips[j][0] = in.nextInt();
            trips[j][1] = in.nextInt();
        }
        System.out.println(cheapestTolls(n, k, parent, toll, price, trips));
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
