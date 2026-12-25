import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is who member i forwards to, i = 1..n. Return one answer per {a, b}.
    static int[] meetMinutes(int n, int[] nxt, int[][] queries) {
        int[][] up = new int[17][n + 1];
        up[0] = nxt;
        for (int k = 1; k < 17; k++)
            for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int a = queries[j][0], b = queries[j][1], t = 0;
            if (a != b) {
                for (int k = 16; k >= 0; k--)
                    if (up[k][a] != up[k][b]) {
                        a = up[k][a]; b = up[k][b]; t += 1 << k;  // viz: jump
                    }
                t = nxt[a] == nxt[b] ? t + 1 : -1;
            }
            answers[j] = t;  // viz: done
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int j = 0; j < q; j++) {
            queries[j][0] = in.nextInt();
            queries[j][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int t : meetMinutes(n, nxt, queries)) out.append(t).append('\n');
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
