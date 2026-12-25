import java.io.*;
import java.util.*;

public class Main {
    // nxt[u] is where tower u passes the ping (nxt[0] is unused). Each query is {a, b, d}.
    static int[] meetTimes(int n, int[] nxt, int[][] queries) {
        int[][] up = new int[30][n + 1];
        up[0] = nxt;
        for (int j = 1; j < 30; j++)
            for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int u = queries[i][0], v = queries[i][1], d = queries[i][2];
            for (int j = 0; j < 30; j++)
                if ((d >> j & 1) == 1) u = up[j][u];
            int when;
            if (u == v) {
                when = d;
            } else if (up[16][u] != up[16][v]) {
                when = -1;
            } else {
                int x = u, y = v, extra = 0;
                for (int j = 15; j >= 0; j--)
                    if (up[j][x] != up[j][y]) {
                        x = up[j][x];
                        y = up[j][y];
                        extra += 1 << j;
                    }
                when = d + extra + 1;
            }
            answers[i] = when;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] ask : queries)
            for (int k = 0; k < 3; k++) ask[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int when : meetTimes(n, nxt, queries)) out.append(when).append('\n');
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
