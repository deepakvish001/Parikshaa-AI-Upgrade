import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 999983;

    static long[][] times(long[][] a, long[][] b, int n) {
        long[][] c = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                long s = 0;
                for (int x = 0; x < n; x++) s += a[i][x] * b[x][j];
                c[i][j] = s % MOD;
            }
        return c;
    }

    // path i is of kind kind[i] from u[i] to v[i]. Return one count per length.
    static long[] countRoutes(int n, String[] words, int K, char[] kind, int[] u, int[] v, long[] lengths) {
        int k = words.length;
        long cap = 1000000000000000001L;
        long[][][][] tables = new long[K + 1][k][][];
        long[][] sizes = new long[K + 1][k];
        for (int x = 0; x < k; x++) {
            tables[0][x] = new long[n][n];
            sizes[0][x] = 1;
        }
        for (int i = 0; i < kind.length; i++) tables[0][kind[i] - 'a'][u[i] - 1][v[i] - 1]++;
        for (int t = 1; t <= K; t++)
            for (int x = 0; x < k; x++) {
                long[][] product = tables[t - 1][words[x].charAt(0) - 'a'];
                long total = sizes[t - 1][words[x].charAt(0) - 'a'];
                for (int i = 1; i < words[x].length(); i++) {
                    int y = words[x].charAt(i) - 'a';
                    product = times(product, tables[t - 1][y], n);
                    total = Math.min(cap, total + sizes[t - 1][y]);
                }
                tables[t][x] = product;
                sizes[t][x] = total;
            }
        long[] answers = new long[lengths.length];
        for (int q = 0; q < lengths.length; q++) {
            long left = lengths[q];
            long[] ways = new long[n];
            ways[0] = 1;
            ArrayDeque<int[]> todo = new ArrayDeque<>();
            todo.push(new int[] {K, 0});
            while (left > 0) {
                int[] top = todo.pop();
                int t = top[0], x = top[1];
                if (sizes[t][x] <= left) {
                    long[] after = new long[n];
                    for (int j = 0; j < n; j++) {
                        for (int i = 0; i < n; i++) after[j] += ways[i] * tables[t][x][i][j];
                        after[j] %= MOD;
                    }
                    ways = after;  // viz: take
                    left -= sizes[t][x];
                } else {
                    for (int i = words[x].length() - 1; i >= 0; i--) todo.push(new int[] {t - 1, words[x].charAt(i) - 'a'});
                }
            }
            answers[q] = ways[n - 1];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), K = in.nextInt(), q = in.nextInt();
        String[] words = new String[k];
        for (int i = 0; i < k; i++) words[i] = in.next();
        int m = in.nextInt();
        char[] kind = new char[m];
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            kind[i] = in.next().charAt(0);
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        long[] lengths = new long[q];
        for (int i = 0; i < q; i++) lengths[i] = in.nextLong();
        for (long a : countRoutes(n, words, K, kind, u, v, lengths)) System.out.println(a);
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
