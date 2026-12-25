import java.io.*;
import java.util.*;

public class Main {
    // queries[j] is {l, r}, 1-based. Return one length per query.
    static int[] longestClimb(int[] v, int[][] queries) {
        int n = v.length;
        int[][] table = new int[16][];
        table[0] = new int[n];
        for (int i = 0; i < n; i++) table[0][i] = i > 0 && v[i] > v[i - 1] ? table[0][i - 1] + 1 : 1;
        int[] last = new int[n];
        last[n - 1] = n - 1;
        for (int i = n - 2; i >= 0; i--) last[i] = v[i + 1] > v[i] ? last[i + 1] : i;
        for (int k = 1; (1 << k) <= n; k++) {
            table[k] = new int[n - (1 << k) + 1];
            for (int i = 0; i < table[k].length; i++) table[k][i] = Math.max(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
        }
        int[] out = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int a = queries[j][0] - 1, b = queries[j][1] - 1;
            int end = Math.min(last[a], b);
            int ans = end - a + 1;
            if (end < b) {
                int k = 31 - Integer.numberOfLeadingZeros(b - end);
                ans = Math.max(ans, Math.max(table[k][end + 1], table[k][b - (1 << k) + 1]));
            }
            out[j] = ans;  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : longestClimb(v, queries)) sb.append(x).append('\n');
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
