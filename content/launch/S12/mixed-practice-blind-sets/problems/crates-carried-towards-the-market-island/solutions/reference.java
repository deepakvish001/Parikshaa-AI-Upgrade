import java.io.*;
import java.util.*;

public class Main {
    static int good(int[] crates, int target, int child, int up) {
        int need = (crates[up] ^ target) - crates[up];
        return need > 0 && need <= crates[child] ? 1 : 0;
    }

    // parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based. Return n numbers.
    static int[] winningMoves(int n, int[] parent, int[] crates) {
        int[] colour = new int[n + 1];
        for (int i = 2; i <= n; i++) colour[i] = colour[parent[i]] ^ 1;
        int[] x = new int[2], odd = new int[2];
        for (int v = 1; v <= n; v++) x[colour[v] ^ 1] ^= crates[v];
        for (int v = 1; v <= n; v++) {
            int c = colour[v] ^ 1;  // viz: odd
            if ((crates[v] ^ x[c]) < crates[v]) odd[c]++;
        }
        int[][] even = new int[2][n + 1];
        for (int i = 2; i <= n; i++) even[colour[i]][1] += good(crates, x[colour[i]], i, parent[i]);
        for (int i = 2; i <= n; i++) {
            int p = parent[i], c = colour[i];
            even[0][i] = even[0][p];
            even[1][i] = even[1][p];
            even[c][i] -= good(crates, x[c], i, p);
            even[c ^ 1][i] += good(crates, x[c ^ 1], p, i);  // viz: turn
        }
        int[] out = new int[n];
        for (int r = 1; r <= n; r++) out[r - 1] = odd[colour[r]] + even[colour[r]][r];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1], crates = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) crates[i] = in.nextInt();
        int[] out = winningMoves(n, parent, crates);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < n; i++) line.append(out[i]).append(i + 1 < n ? " " : "");
        System.out.println(line);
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
