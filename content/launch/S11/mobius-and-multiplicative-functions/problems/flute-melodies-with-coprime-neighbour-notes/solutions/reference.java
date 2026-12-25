import java.io.*;
import java.util.*;

public class Main {
    static long countMelodies(int m, int L, int[] banned) {
        final long MOD = 1000000007L;
        int[] mu = new int[m + 1];
        mu[1] = 1;
        for (int d = 1; d <= m; d++)
            for (int x = 2 * d; x <= m; x += d) mu[x] -= mu[d];
        long[] ok = new long[m + 1];
        Arrays.fill(ok, 1);
        ok[0] = 0;
        for (int x : banned) ok[x] = 0;
        long[] ways = ok.clone();
        for (int s = 1; s < L; s++) {
            long[] next = new long[m + 1];
            for (int d = 1; d <= m; d++) {
                if (mu[d] == 0) continue;
                long value = 0;
                for (int x = d; x <= m; x += d) value += ways[x];
                value = (value % MOD) * mu[d];  // viz: divisor
                for (int x = d; x <= m; x += d) next[x] += value;
            }
            for (int x = 1; x <= m; x++) ways[x] = ok[x] == 1 ? (next[x] % MOD + MOD) % MOD : 0;  // viz: step
        }
        long total = 0;
        for (long v : ways) total = (total + v) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), L = in.nextInt(), b = in.nextInt();
        int[] banned = new int[b];
        for (int i = 0; i < b; i++) banned[i] = in.nextInt();
        System.out.println(countMelodies(m, L, banned));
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
