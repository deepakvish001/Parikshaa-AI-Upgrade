import java.io.*;
import java.util.*;

public class Main {
    static long[] passFares(int n, int[][] flights, int[][] queries) {
        long INF = 1000000000000L;
        long[][] d = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        for (int[] f : flights) d[f[0] - 1][f[1] - 1] = Math.min(d[f[0] - 1][f[1] - 1], f[2]);
        List<List<Integer>> waiting = new ArrayList<>();
        for (int t = 0; t <= n; t++) waiting.add(new ArrayList<>());
        for (int i = 0; i < queries.length; i++) waiting.get(queries[i][2]).add(i);
        long[] answers = new long[queries.length];
        for (int t = 0; t <= n; t++) {
            if (t > 0) {
                int k = t - 1;  // viz: open
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
            }
            for (int i : waiting.get(t)) {
                long x = d[queries[i][0] - 1][queries[i][1] - 1];
                answers[i] = x < INF ? x : -1;  // viz: answer
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] flights = new int[m][3];
        for (int[] f : flights) for (int j = 0; j < 3; j++) f[j] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] x : queries) for (int j = 0; j < 3; j++) x[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : passFares(n, flights, queries)) out.append(x).append('\n');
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
