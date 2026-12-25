import java.io.*;
import java.util.*;

public class Main {
    // up[i] is the next station after i (0 = none). Query i is (from[i], k[i]).
    static int[] kthStop(int n, int[] up, int[] from, int[] k) {
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] table = new int[levels][n + 1];
        table[0] = up;
        for (int j = 1; j < levels; j++) {
            for (int v = 0; v <= n; v++) table[j][v] = table[j - 1][table[j - 1][v]];
        }
        int[] answers = new int[from.length];
        for (int i = 0; i < from.length; i++) {
            if (k[i] >= n) {
                answers[i] = -1;
                continue;
            }
            int v = from[i];
            for (int j = 0; j < levels && (k[i] >> j) > 0; j++) {
                if (((k[i] >> j) & 1) == 1) v = table[j][v];  // viz: jump
            }
            answers[i] = v != 0 ? v : -1;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) up[i] = in.nextInt();
        int[] from = new int[q];
        int[] k = new int[q];
        for (int i = 0; i < q; i++) {
            from[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int a : kthStop(n, up, from, k)) out.append(a).append('\n');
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
