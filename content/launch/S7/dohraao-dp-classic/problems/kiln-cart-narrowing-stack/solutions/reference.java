import java.io.*;
import java.util.*;

public class Main {
    static int richestStack(int W, int[] d, int[] w, int[] p) {
        int n = d.length, best = 0;
        int[][] tops = new int[n][W + 1];
        for (int i = 0; i < n; i++) {
            if (w[i] > W) continue;
            tops[i][w[i]] = p[i];
            for (int j = 0; j < i; j++) {
                if (d[j] < d[i]) continue;
                for (int c = w[i] + 1; c <= W; c++)
                    if (tops[j][c - w[i]] > 0) tops[i][c] = Math.max(tops[i][c], tops[j][c - w[i]] + p[i]);
            }
            for (int v : tops[i]) best = Math.max(best, v);  // viz: pot
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt();
        int[] d = new int[n], w = new int[n], p = new int[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            w[i] = in.nextInt();
            p[i] = in.nextInt();
        }
        System.out.println(richestStack(W, d, w, p));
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
