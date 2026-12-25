import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[][] choose = new long[205][205];

    static long atMost(int n, int m, int limit, int[] k, int[] know) {
        if (limit < 0) return 0;
        long[] ways = new long[n + 1];
        ways[0] = 1;
        int room = limit;
        for (int v = m - 1; v >= 0; v--) {
            room += k[v];  // viz: well
            long[] after = new long[n + 1];
            int top = Math.min(room, know[v]);
            for (int j = 0; j <= top; j++) {
                if (ways[j] == 0) continue;
                long[] row = choose[know[v] - j];
                for (int x = 0; j + x <= top; x++) after[j + x] = (after[j + x] + ways[j] * row[x]) % MOD;
            }
            ways = after;
        }
        return ways[n];
    }

    // k has m entries, c has n entries.
    static long countChoices(int n, int m, int r, int[] k, int[] c) {
        for (int i = 0; i <= n; i++) {
            choose[i][0] = 1;
            for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
        }
        int[] know = new int[m];
        for (int x : c) for (int v = 0; v < x; v++) know[v]++;
        return Math.floorMod(atMost(n, m, r, k, know) - atMost(n, m, r - 1, k, know), MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        int[] k = new int[m], c = new int[n];
        for (int i = 0; i < m; i++) k[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countChoices(n, m, r, k, c));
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
