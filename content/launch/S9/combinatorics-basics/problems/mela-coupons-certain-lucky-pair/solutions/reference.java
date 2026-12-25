import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return {coupons to pull or -1, number of largest dull sets mod MOD}.
    static long[] couponDraw(long n, long m) {
        long full = n / m, rest = n % m;
        long size = 0, ways = 1;
        if (full > 0) {
            size = 1;
            ways = full % MOD;
        }
        for (long r = 1; 2 * r < m; r++) {
            long a = full + (r <= rest ? 1 : 0);
            long b = full + (m - r <= rest ? 1 : 0);
            size += Math.max(a, b);  // viz: group
            if (a == b && a > 0) ways = ways * 2 % MOD;
        }
        if (m % 2 == 0) {
            long middle = full + (m / 2 <= rest ? 1 : 0);
            if (middle > 0) {
                size += 1;
                ways = ways * (middle % MOD) % MOD;
            }
        }
        long need = size == n ? -1 : size + 1;
        return new long[] {need, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long m = in.nextLong();
        long[] answer = couponDraw(n, m);
        System.out.println(answer[0] + " " + answer[1]);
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
