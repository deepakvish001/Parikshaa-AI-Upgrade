import java.io.*;
import java.util.*;

public class Main {
    // Return the number of ways modulo 998244353.
    static int countTrios(int n, int limit, int[] height) {
        final int MOD = 998244353;
        int[] h = height.clone();
        Arrays.sort(h);
        long[][][] cur = new long[31][21][limit + 1], nxt = new long[31][21][limit + 1];
        cur[0][0][0] = 1;
        for (int i = 0; i < n; i++) {
            int step = i > 0 ? h[i] - h[i - 1] : 0, left = n - i - 1;
            for (long[][] plane : nxt)
                for (long[] row : plane) Arrays.fill(row, 0);
            for (int one = 0; one <= 30; one++)
                for (int two = 0; two <= 20; two++) {
                    int cost = (one + two) * step;
                    for (int used = 0; used + cost <= limit; used++) {
                        long v = cur[one][two][used];
                        if (v == 0) continue;
                        int now = used + cost;
                        if (2 * (one + 1) + two <= left) nxt[one + 1][two][now] = (nxt[one + 1][two][now] + v) % MOD;
                        if (one > 0 && 2 * (one - 1) + two + 1 <= left) nxt[one - 1][two + 1][now] = (nxt[one - 1][two + 1][now] + v * one) % MOD;
                        if (two > 0 && 2 * one + two - 1 <= left) nxt[one][two - 1][now] = (nxt[one][two - 1][now] + v * two) % MOD;
                    }
                }
            long[][][] swap = cur;
            cur = nxt;
            nxt = swap;  // viz: dancer
        }
        long total = 0;
        for (long v : cur[0][0]) total = (total + v) % MOD;
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        System.out.println(countTrios(n, limit, height));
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
