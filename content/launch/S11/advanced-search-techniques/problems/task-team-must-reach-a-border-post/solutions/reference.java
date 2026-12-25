import java.io.*;
import java.util.*;

public class Main {
    // par[i] is the boss of post i (posts from 1). a and b are 0-based. Return {p, q}.
    static long[] bestTeam(int n, int[] par, int[] a, int[] b) {
        long p = 0, q = 1;
        long[] sum = new long[n], cases = new long[n], people = new long[n];
        long[] cost = new long[n], costA = new long[n], costB = new long[n];
        while (true) {
            for (int i = 0; i < n; i++) {
                sum[i] = a[i] * q - b[i] * p;
                cases[i] = a[i];
                people[i] = b[i];
                cost[i] = Long.MAX_VALUE;
            }
            long h = 0, ha = 0, hb = 1;
            for (int v = n - 1; v >= 0; v--) {
                boolean leaf = cost[v] == Long.MAX_VALUE;
                h = leaf ? sum[v] : sum[v] - cost[v];
                ha = leaf ? cases[v] : cases[v] - costA[v];
                hb = leaf ? people[v] : people[v] - costB[v];
                if (v == 0) break;
                int u = par[v + 1] - 1;
                long gain = 0, ga = 0, gb = 0;
                if (sum[v] > 0) {
                    gain = sum[v];
                    ga = cases[v];
                    gb = people[v];
                    sum[u] += gain;
                    cases[u] += ga;
                    people[u] += gb;
                }
                if (gain - h < cost[u]) {
                    cost[u] = gain - h;
                    costA[u] = ga - ha;
                    costB[u] = gb - hb;
                }
            }
            if (h <= 0) return new long[] {p, q};  // viz: round
            long x = ha, y = hb;
            while (y != 0) {
                long r = x % y;
                x = y;
                y = r;
            }
            p = ha / x;
            q = hb / x;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] par = new int[n + 1], a = new int[n], b = new int[n];
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        long[] r = bestTeam(n, par, a, b);
        System.out.println(r[0] + " " + r[1]);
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
