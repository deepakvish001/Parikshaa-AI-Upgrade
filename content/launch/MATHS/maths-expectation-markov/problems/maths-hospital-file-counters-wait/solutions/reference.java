import java.io.*;
import java.util.*;

public class Main {
    // f, s, b are indexed from 1. Return the answer of every query {x, y} mod 998244353.
    static long[] counterDays(int n, int[] f, int[] s, int[] b, int[][] queries) {
        final long M = 998244353;
        long[] inv = new long[101], total = new long[n + 1], answers = new long[queries.length];
        inv[1] = 1;
        for (int k = 2; k <= 100; k++) inv[k] = M - (M / k) * inv[(int) (M % k)] % M;
        for (int i = 1; i <= n; i++) {
            long back = 100 - f[i] - s[i];
            long days = (100 + back * ((total[i - 1] - total[b[i] - 1] + M) % M)) % M * inv[f[i]] % M;
            total[i] = (total[i - 1] + days) % M;  // viz: counter
        }
        for (int k = 0; k < queries.length; k++) {
            answers[k] = (total[queries[k][1] - 1] - total[queries[k][0] - 1] + M) % M;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] f = new int[n + 1], s = new int[n + 1], b = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            f[i] = in.nextInt();
            s[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long a : counterDays(n, f, s, b, queries)) out.append(a).append('\n');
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
