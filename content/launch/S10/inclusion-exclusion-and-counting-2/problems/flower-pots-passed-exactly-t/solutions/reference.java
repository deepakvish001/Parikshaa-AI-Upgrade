import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inverse;

    static long choose(int a, int b) {
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
    }

    static long countRoutes(int n, int m, int t, int[][] pots) {
        int k = pots.length;
        int top = Math.max(n + m, k);
        fact = new long[top + 1];
        inverse = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        long result = 1, base = fact[top];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[top] = result;
        for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        Arrays.sort(pots, (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        long[][] link = new long[k][k];
        long[] after = new long[k], chain = new long[k], sums = new long[k + 1];
        for (int i = 0; i < k; i++) {
            int x = pots[i][0], y = pots[i][1];
            for (int j = 0; j < i; j++) {
                int px = pots[j][0], py = pots[j][1];
                if (py <= y) link[i][j] = choose(x - px + y - py, x - px);
            }
            after[i] = choose(n - x + m - y, n - x);
            chain[i] = choose(x + y, x);
        }
        sums[0] = choose(n + m, n);
        for (int size = 1; size <= k; size++) {
            long sum = 0;
            for (int i = 0; i < k; i++) sum = (sum + chain[i] * after[i]) % MOD;
            sums[size] = sum;  // viz: level
            long[] longer = new long[k];
            for (int i = 0; i < k; i++)
                for (int j = 0; j < i; j++)
                    longer[i] = (longer[i] + chain[j] * link[i][j]) % MOD;
            chain = longer;
        }
        long total = 0;
        for (int j = t; j <= k; j++) {
            long term = choose(j, t) * sums[j] % MOD;
            total = (total + ((j - t) % 2 == 0 ? term : MOD - term)) % MOD;  // viz: undo
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        int[][] pots = new int[k][2];
        for (int[] p : pots) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(countRoutes(n, m, t, pots));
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
