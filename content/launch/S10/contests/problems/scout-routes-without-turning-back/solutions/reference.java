import java.io.*;
import java.util.*;

public class Main {
    // trails[i] = {a, b}, posts are 1-based. Return the number of routes modulo 1000000007.
    static long countRoutes(int n, int[][] trails, int s, int t, long steps) {
        long[][] adj = new long[n][n];
        long[] deg = new long[n];
        for (int[] e : trails) {
            adj[e[0] - 1][e[1] - 1] = adj[e[1] - 1][e[0] - 1] = 1;
            deg[e[0] - 1]++;
            deg[e[1] - 1]++;
        }
        s--;
        t--;
        if (steps == 0) return s == t ? 1 : 0;
        if (steps == 1) return adj[s][t];
        int size = 2 * n;
        long[] vec = new long[size];
        for (int i = 0; i < n; i++) vec[n + i] = adj[i][t];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) vec[i] += adj[i][j] * adj[j][t];
        vec[t] -= deg[t];
        for (int i = 0; i < size; i++) vec[i] = Math.floorMod(vec[i], MOD);
        long[][] step = new long[size][size];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) step[i][j] = adj[i][j];
            step[i][n + i] = (MOD + 1 - deg[i]) % MOD;  // viz: post
            step[n + i][i] = 1;
        }
        long power = steps - 2;
        while (power > 0) {
            if ((power & 1) == 1) {
                long[] nv = new long[size];
                for (int i = 0; i < size; i++)
                    for (int j = 0; j < size; j++) nv[i] = (nv[i] + step[i][j] * vec[j]) % MOD;
                vec = nv;
            }
            power >>= 1;
            if (power > 0) {
                long[][] sq = new long[size][size];
                for (int i = 0; i < size; i++)
                    for (int k = 0; k < size; k++) {
                        if (step[i][k] == 0) continue;
                        for (int j = 0; j < size; j++) sq[i][j] = (sq[i][j] + step[i][k] * step[k][j]) % MOD;
                    }
                step = sq;
            }
        }
        return vec[s];
    }
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        long steps = in.nextLong();
        int[][] trails = new int[m][2];
        for (int i = 0; i < m; i++) {
            trails[i][0] = in.nextInt();
            trails[i][1] = in.nextInt();
        }
        System.out.println(countRoutes(n, trails, s, t, steps));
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
