import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // roads[i] = {u, v} from u to v, dark[i] = {t, x}. Return the number of routes modulo 10^9 + 7.
    static long countRoutes(int n, int[][] roads, long[][] dark, long total) {
        long[][][] power = new long[64][][];
        power[0] = new long[n][n];
        for (int[] r : roads) power[0][r[0] - 1][r[1] - 1] = 1;
        for (int p = 1; (total >> p) > 0; p++) {
            long[][] last = power[p - 1], next = new long[n][n];
            for (int i = 0; i < n; i++)
                for (int h = 0; h < n; h++)
                    for (int j = 0; j < n; j++) next[i][j] = (next[i][j] + last[i][h] * last[h][j]) % MOD;
            power[p] = next;
        }
        Arrays.sort(dark, (a, b) -> Long.compare(a[0], b[0]));
        long[] ways = new long[n];
        ways[0] = 1;
        long now = 0;
        for (int i = 0; i <= dark.length; i++) {
            long t = i < dark.length ? dark[i][0] : total;
            int x = i < dark.length ? (int) dark[i][1] : 0;
            long gap = t - now;
            for (int j = 0; gap > 0; j++, gap >>= 1) {
                if ((gap & 1) == 0) continue;
                long[] moved = new long[n];
                for (int a = 0; a < n; a++)
                    for (int b = 0; b < n; b++) moved[b] = (moved[b] + ways[a] * power[j][a][b]) % MOD;
                ways = moved;
            }
            now = t;
            if (x > 0) ways[x - 1] = 0;  // viz: dark
        }
        long routes = Arrays.stream(ways).sum() % MOD;  // viz: finish
        return routes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int k = in.nextInt();
        long total = in.nextLong();
        int[][] roads = new int[m][];
        for (int i = 0; i < m; i++) roads[i] = new int[] {in.nextInt(), in.nextInt()};
        long[][] dark = new long[k][];
        for (int i = 0; i < k; i++) dark[i] = new long[] {in.nextLong(), in.nextLong()};
        System.out.println(countRoutes(n, roads, dark, total));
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
