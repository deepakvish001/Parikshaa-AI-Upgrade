import java.io.*;
import java.util.*;

public class Main {
    static int bestTrek(int k, int[] v, int[] p, int[] w) {
        int n = v.length;
        final int NEG = -1000000000;
        int[][] shut = new int[n][];
        int[][] open = new int[n][];
        for (int i = 0; i < n; i++) {
            shut[i] = new int[] {NEG, v[i]};
            open[i] = new int[] {NEG, v[i]};
        }
        for (int c = n - 1; c > 0; c--) {
            int u = p[c], d = w[c];
            int la = shut[u].length, lb = shut[c].length;
            int size = Math.min(la + lb - 2, k);
            int[] na = Arrays.copyOf(shut[u], Math.max(size + 1, la));
            int[] no = Arrays.copyOf(open[u], Math.max(size + 1, la));
            for (int i = la; i < na.length; i++) na[i] = no[i] = NEG;
            for (int i = 1; i < la; i++) {
                for (int j = 1; j < lb && i + j <= size; j++) {
                    na[i + j] = Math.max(na[i + j], shut[u][i] + shut[c][j] - 2 * d);
                    int y = Math.max(open[u][i] + shut[c][j] - 2 * d, shut[u][i] + open[c][j] - d);
                    no[i + j] = Math.max(no[i + j], y);
                }
                int here = i;  // viz: merge
            }
            shut[u] = na;
            open[u] = no;
            shut[c] = null;
            open[c] = null;
        }
        return open[0][k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] v = new int[n];
        int[] p = new int[n];
        int[] w = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        for (int i = 1; i < n; i++) {
            p[i] = in.nextInt() - 1;
            w[i] = in.nextInt();
        }
        System.out.println(bestTrek(k, v, p, w));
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
