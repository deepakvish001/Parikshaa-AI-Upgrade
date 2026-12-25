import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact, inv;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static long ways(int r, int c, int x, int y) {
        if (x < r || y < c) return 0;
        int down = x - r, right = y - c;
        return fact[down + right] * inv[down] % MOD * inv[right] % MOD;
    }

    // Return the number of routes (modulo MOD) for every day {r1, c1, r2, c2}.
    static long[] cartRoutes(int h, int w, int[][] days) {
        int n = h + w;
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long total = ways(1, 1, h, w);
        long[] answer = new long[days.length];
        for (int j = 0; j < days.length; j++) {
            int r1 = days[j][0], c1 = days[j][1], r2 = days[j][2], c2 = days[j][3];
            long viaA = ways(1, 1, r1, c1) * ways(r1, c1, h, w) % MOD;  // viz: a
            long result = (total - viaA + MOD) % MOD;
            if (r1 != r2 || c1 != c2) {
                long viaB = ways(1, 1, r2, c2) * ways(r2, c2, h, w) % MOD;
                long ab = ways(1, 1, r1, c1) * ways(r1, c1, r2, c2) % MOD * ways(r2, c2, h, w) % MOD;
                long ba = ways(1, 1, r2, c2) * ways(r2, c2, r1, c1) % MOD * ways(r1, c1, h, w) % MOD;
                result = (result - viaB + MOD + ab + ba) % MOD;  // viz: b
            }
            answer[j] = result;  // viz: put
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), q = in.nextInt();
        int[][] days = new int[q][4];
        for (int[] d : days)
            for (int i = 0; i < 4; i++) d[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : cartRoutes(h, w, days)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
