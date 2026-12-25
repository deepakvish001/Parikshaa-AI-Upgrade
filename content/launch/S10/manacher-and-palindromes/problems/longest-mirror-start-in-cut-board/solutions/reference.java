import java.io.*;
import java.util.*;

public class Main {
    // queries[i] is {l, r}, 1-indexed. Return one length for each.
    static int[] mirrorStarts(String s, int[][] queries) {
        int n = s.length(), size = 2 * n + 1;
        char[] t = new char[size];
        Arrays.fill(t, '#');
        for (int i = 0; i < n; i++) t[2 * i + 1] = s.charAt(i);
        int[] d = new int[size];
        int center = 0, right = 0;
        for (int c = 0; c < size; c++) {
            int r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
            while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
            d[c] = r;
            if (c + r > right) { center = c; right = c + r; }
        }
        int base = 1;
        while (base < size) base *= 2;
        int[] low = new int[2 * base];
        Arrays.fill(low, Integer.MAX_VALUE);
        for (int c = 0; c < size; c++) low[base + c] = c - d[c];
        for (int i = base - 1; i > 0; i--) low[i] = Math.min(low[2 * i], low[2 * i + 1]);
        int[] answers = new int[queries.length];
        for (int k = 0; k < queries.length; k++) {
            int left = queries[k][0], end = queries[k][1];
            int start = 2 * (left - 1);
            int i = base + left - 1 + end;
            while (low[i] > start) {
                while ((i & 1) == 0) i >>= 1;
                i--;
            }
            while (i < base) {
                i = 2 * i + 1;
                if (low[i] > start) i--;
            }
            answers[k] = i - base - start;  // viz: found
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int q = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : mirrorStarts(s, queries)) out.append(x).append('\n');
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
