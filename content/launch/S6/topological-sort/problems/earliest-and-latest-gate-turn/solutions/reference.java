import java.io.*;
import java.util.*;

public class Main {
    // rule i is u[i] before v[i]. Return {earliest, latest} for gates 1..n.
    static int[][] turnRange(int n, int[] u, int[] v) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1], order = new int[n];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i]).add(v[i]);
            waiting[v[i]]++;
        }
        int len = 0;
        for (int g = 1; g <= n; g++)
            if (waiting[g] == 0) order[len++] = g;
        int words = n / 64 + 1;
        long[][] above = new long[n + 1][words], below = new long[n + 1][words];
        for (int i = 0; i < len; i++) {
            int g = order[i];
            for (int w : after.get(g)) {
                for (int k = 0; k < words; k++) above[w][k] |= above[g][k];
                above[w][g / 64] |= 1L << (g % 64);
                if (--waiting[w] == 0) order[len++] = w;
            }
        }
        int[][] result = new int[n][2];
        for (int i = n - 1; i >= 0; i--) {
            int g = order[i];
            for (int w : after.get(g)) {
                for (int k = 0; k < words; k++) below[g][k] |= below[w][k];
                below[g][w / 64] |= 1L << (w % 64);
            }
            int before = 0, later = 0;
            for (int k = 0; k < words; k++) {
                before += Long.bitCount(above[g][k]);
                later += Long.bitCount(below[g][k]);
            }
            result[g - 1] = new int[] {before + 1, n - later};  // viz: range
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] r : turnRange(n, u, v)) out.append(r[0]).append(' ').append(r[1]).append('\n');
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
