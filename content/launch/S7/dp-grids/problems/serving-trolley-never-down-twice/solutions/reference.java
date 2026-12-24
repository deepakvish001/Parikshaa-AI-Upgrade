import java.io.*;
import java.util.*;

public class Main {
    static int trolleyRoutes(int n, int m) {
        final int mod = 1000000007;
        int[] across = new int[m];
        int[] down = new int[m];
        int total = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                down[c] = across[c];
                across[c] = c > 0 ? (across[c - 1] + down[c - 1]) % mod : 0;
                if (r == 0 && c == 0) across[0] = 1;
                total = (across[c] + down[c]) % mod;  // viz: tile
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        System.out.println(trolleyRoutes(n, m));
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
