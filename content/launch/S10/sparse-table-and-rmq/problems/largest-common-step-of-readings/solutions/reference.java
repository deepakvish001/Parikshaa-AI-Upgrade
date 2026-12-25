import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // queries[i] is {l, r}, 1-based. Return one answer per query.
    static int[] largestSteps(int[] a, int[][] queries) {
        int m = a.length - 1;
        int[][] table = new int[17][];
        table[0] = new int[m];
        for (int i = 0; i < m; i++) table[0][i] = Math.abs(a[i + 1] - a[i]);
        for (int k = 1; (1 << k) <= m; k++) {
            table[k] = new int[m - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = common(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        }
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1];
            int ans = 0;
            if (l < r) {
                int k = 31 - Integer.numberOfLeadingZeros(r - l);
                ans = common(table[k][l - 1], table[k][r - 1 - (1 << k)]);
            }
            out[j] = ans;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : largestSteps(a, queries)) sb.append(x).append('\n');
        System.out.print(sb);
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
