import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) { int t = x % y; x = y; y = t; }
        return x;
    }

    static int[] sameRemainder(int[] a, int[][] queries) {
        int m = a.length - 1;
        int[][] table = new int[18][];
        table[0] = new int[m];
        for (int i = 0; i < m; i++) table[0][i] = Math.abs(a[i + 1] - a[i]);
        for (int k = 1, half = 1; 2 * half <= m; k++, half *= 2) {
            int[] prev = table[k - 1];
            table[k] = new int[prev.length - half];
            for (int i = 0; i < table[k].length; i++) table[k][i] = common(prev[i], prev[i + half]);
        }
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1];
            int length = r - l, g = 0;
            if (length > 0) {
                int k = 31 - Integer.numberOfLeadingZeros(length);
                g = common(table[k][l - 1], table[k][r - 1 - (1 << k)]);
            }
            answers[j] = g; // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int g : sameRemainder(a, queries)) out.append(g).append('\n');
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
