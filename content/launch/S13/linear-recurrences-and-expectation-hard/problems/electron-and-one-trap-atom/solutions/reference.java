import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // w[i] are the 2b weights of atom i, for i = 1..n. Return the answers for the traps 1..n.
    static long[] hopsWithTrap(int n, int b, int s, int[][] w) {
        long[][] rows = new long[n + b + 1][2 * b + 1];  // rows[i][b + d] is column i + d
        long[] hops = new long[n + b + 1], pivot = new long[n + b + 1], line = new long[n + b + 1];
        long[] chance = new long[n + 1], answer = new long[n];
        for (int i = 1; i <= n; i++) {
            for (int d = 1; d <= b; d++) {
                if (i - d >= 1) rows[i][b - d] = (MOD - w[i][b - d]) % MOD;
                if (i + d <= n) rows[i][b + d] = (MOD - w[i][b + d - 1]) % MOD;
            }
            for (int x : w[i]) hops[i] += x;
            rows[i][b] = hops[i];
        }
        // up[i][u]: entry (i, i+u) divided by the pivot; low[i][u]: the factor of row i+u
        long[][] up = new long[n + b + 1][b + 1], low = new long[n + b + 1][b + 1];
        for (int i = 1; i <= n; i++) {
            long inv = pivot[i] = power(rows[i][b], MOD - 2);
            for (int u = 1; u <= b; u++) up[i][u] = rows[i][b + u] * inv % MOD;
            for (int t = 1; t <= b && i + t <= n; t++) {
                long[] below = rows[i + t];
                long f = below[b - t] * inv % MOD;
                low[i][t] = f;
                for (int u = 1; u <= b; u++) below[b - t + u] = (below[b - t + u] + (MOD - f) * rows[i][b + u]) % MOD;
                hops[i + t] = (hops[i + t] + (MOD - f) * hops[i]) % MOD;  // viz: down
            }
        }
        // row s of the inverse, first half
        line[s] = 1;
        for (int i = s; i <= n; i++) {
            for (int u = 1; u <= b; u++) line[i + u] = (line[i + u] + (MOD - line[i]) * up[i][u]) % MOD;
            line[i] = line[i] * pivot[i] % MOD;
        }
        long[][] near = new long[b + 1][b + 1];  // inverse at rows and columns i..i+b
        for (int i = n; i >= 1; i--) {
            hops[i] = hops[i] * pivot[i] % MOD;
            for (int u = 1; u <= b; u++) {
                hops[i] = (hops[i] + (MOD - up[i][u]) * hops[i + u]) % MOD;
                line[i] = (line[i] + (MOD - low[i][u]) * line[i + u]) % MOD;
            }
            for (int r = b; r >= 1; r--) for (int c = b; c >= 1; c--) near[r][c] = near[r - 1][c - 1];
            for (int v = 1; v <= b; v++) {
                near[0][v] = near[v][0] = 0;
                for (int u = 1; u <= b; u++) {
                    near[0][v] = (near[0][v] + (MOD - up[i][u]) * near[u][v]) % MOD;
                    near[v][0] = (near[v][0] + (MOD - low[i][u]) * near[v][u]) % MOD;
                }
            }
            near[0][0] = pivot[i];
            for (int u = 1; u <= b; u++) near[0][0] = (near[0][0] + (MOD - up[i][u]) * near[u][0]) % MOD;
            chance[i] = line[i] * power(near[0][0], MOD - 2) % MOD;  // viz: back
        }
        for (int i = 1; i <= n; i++) answer[i - 1] = (hops[s] + (MOD - chance[i]) * hops[i]) % MOD;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt(), s = in.nextInt();
        int[][] w = new int[n + 1][2 * b];
        for (int i = 1; i <= n; i++) for (int j = 0; j < 2 * b; j++) w[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : hopsWithTrap(n, b, s, w)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
