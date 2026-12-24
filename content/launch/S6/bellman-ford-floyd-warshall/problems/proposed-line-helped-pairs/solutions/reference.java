import java.io.*;
import java.util.*;

public class Main {
    static int[] helpedPairs(int n, int[][] lines, int[][] proposals) {
        long INF = 1000000000000L;
        long[][] d = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        for (int[] l : lines) {
            int u = l[0] - 1, v = l[1] - 1;
            if (u != v && l[2] < d[u][v]) d[u][v] = d[v][u] = l[2];
        }
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        int[] answers = new int[proposals.length];
        for (int p = 0; p < proposals.length; p++) {
            int a = proposals[p][0] - 1, b = proposals[p][1] - 1, w = proposals[p][2];
            int helped = 0;
            for (int x = 0; x < n; x++)
                for (int y = x + 1; y < n; y++) {
                    long through = Math.min(d[x][a] + w + d[b][y], d[x][b] + w + d[a][y]);
                    if (through < d[x][y]) {
                        helped++;  // viz: gain
                    }
                }
            answers[p] = helped;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[m][3];
        for (int[] l : lines) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        int[][] proposals = new int[q][3];
        for (int[] l : proposals) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        for (int x : helpedPairs(n, lines, proposals)) System.out.println(x);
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
