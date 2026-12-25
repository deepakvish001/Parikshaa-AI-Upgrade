import java.io.*;
import java.util.*;

public class Main {
    // places {white, black} of game t in round r; place n - 1 is the middle
    static int[] gameAt(int n, int r, int t) {
        if (t == 0) return r % 2 == 0 ? new int[] {n - 1, r} : new int[] {r, n - 1};
        int x = (r + t) % (n - 1), y = (r - t + n - 1) % (n - 1);
        return t % 2 == 1 ? new int[] {x, y} : new int[] {y, x};
    }

    // first[t] = {white, black}. Return rounds[r][t] = {white, black}.
    static int[][][] planCamp(int n, int[][] first) {
        int[] child = new int[n];
        for (int t = 0; t < n / 2; t++) {
            int[] g = gameAt(n, 0, t);
            child[g[0]] = first[t][0];
            child[g[1]] = first[t][1];
        }
        int[][][] rounds = new int[n - 1][n / 2][];
        for (int r = 0; r < n - 1; r++) {
            for (int t = 0; t < n / 2; t++) {
                int[] g = gameAt(n, r, t);
                rounds[r][t] = new int[] {child[g[0]], child[g[1]]};  // viz: game
            }
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] first = new int[n / 2][2];
        for (int[] g : first) {
            g[0] = in.nextInt();
            g[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        out.append(n - 2).append('\n');
        for (int[][] games : planCamp(n, first)) {
            for (int[] g : games) out.append(g[0]).append(' ').append(g[1]).append(' ');
            out.setCharAt(out.length() - 1, '\n');
        }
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
