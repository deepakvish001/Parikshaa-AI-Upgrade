import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long[] expectedChecks(int[][] levels, int[][] queries) {
        long[] inverse = new long[101];
        inverse[1] = 1;
        for (int v = 2; v <= 100; v++) inverse[v] = (M - (M / v) * inverse[(int) (M % v)] % M) % M;
        long[] total = new long[levels.length + 1];
        long last = 0;
        for (int i = 0; i < levels.length; i++) {
            last = (100 + levels[i][1] * last + levels[i][2] * total[i]) % M * inverse[levels[i][0]] % M;
            total[i + 1] = (total[i] + last) % M;  // viz: step
        }
        long[] answer = new long[queries.length];
        for (int k = 0; k < queries.length; k++) answer[k] = (total[queries[k][1]] - total[queries[k][0]] + M) % M;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] levels = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) levels[i][j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long v : expectedChecks(levels, queries)) text.append(v).append('\n');
        System.out.print(text);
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
