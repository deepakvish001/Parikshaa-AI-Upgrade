import java.io.*;
import java.util.*;

public class Main {
    // boss[i] is the boss of agent i for i = 2..n. Return the count modulo 998244353.
    static long countLines(int n, int[] boss, int m) {
        final long mod = 998244353L;
        long[][][] ways = new long[n + 1][][];
        for (int v = 1; v <= n; v++) ways[v] = new long[][] {{1}, {0}, {0}};
        for (int child = n; child > 1; child--) {
            int parent = boss[child];
            int s = ways[child][0].length, t = ways[parent][0].length;
            long[][] merged = new long[3][s + t];
            long[][] up = ways[parent];
            for (int j = 0; j < s; j++) {
                long freeChild = (ways[child][0][j] + ways[child][1][j]) % mod;
                long cut = (ways[child][0][j] + 2 * (ways[child][1][j] + ways[child][2][j])) % mod;
                for (int i = 0; i < t; i++) {
                    for (int d = 0; d < 3; d++) merged[d][i + j] = (merged[d][i + j] + up[d][i] * cut) % mod;
                    for (int d = 1; d < 3; d++) merged[d][i + j + 1] = (merged[d][i + j + 1] + up[d - 1][i] * freeChild) % mod;
                }
            }
            ways[child] = null;
            ways[parent] = merged;  // viz: merge
        }
        long[] factorial = new long[n + 1];
        long[] inverse = new long[n + 1];
        factorial[0] = 1;
        for (int i = 1; i <= n; i++) factorial[i] = factorial[i - 1] * i % mod;
        long base = factorial[n];
        inverse[n] = 1;
        for (long e = mod - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) inverse[n] = inverse[n] * base % mod;
            base = base * base % mod;
        }
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
        long answer = 0;
        for (int j = m; j < n; j++) {
            long total = (ways[1][0][j] + 2 * (ways[1][1][j] + ways[1][2][j])) % mod;
            long term = factorial[j] * inverse[m] % mod * inverse[j - m] % mod * total % mod * factorial[n - j] % mod;
            answer = (answer + ((j - m) % 2 == 1 ? mod - term : term)) % mod;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] boss = new int[n + 1];
        for (int i = 2; i <= n; i++) boss[i] = in.nextInt();
        System.out.println(countLines(n, boss, m));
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
