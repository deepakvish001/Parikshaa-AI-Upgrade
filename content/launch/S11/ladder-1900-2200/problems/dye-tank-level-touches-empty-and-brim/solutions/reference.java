import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact, inverse;
    static int moves, start, finish;

    static long band(int low, int high) {
        if (!(low <= start && start <= high && low <= finish && finish <= high)) return 0;
        int n = moves;
        long a = start - low, b = finish - low, period = 2L * (high - low + 2), total = 0;
        for (int turn = 0; turn < 2; turn++) {
            long shift = turn == 0 ? b - a : b + a + 2;
            for (long move = Math.floorMod(shift + n, period) - n; move <= n; move += period) {
                if (((n + move) & 1) != 0) continue;
                int up = (int) ((n + move) / 2);
                long ways = inverse[up] * inverse[n - up] % MOD;
                total = (total + (turn == 0 ? ways : MOD - ways)) % MOD;
            }
        }
        return total * fact[n] % MOD;
    }

    // Levels 0..h, start s, end e, n moves of +1 or -1. Return the count mod 1000000007.
    static long countDays(int n, int h, int s, int e) {
        moves = n;
        start = s;
        finish = e;
        fact = new long[n + 1];
        inverse = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[n], power = MOD - 2, result = 1;
        while (power > 0) {
            if ((power & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            power >>= 1;
        }
        inverse[n] = result;
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        long answer = band(0, h);  // viz: band
        answer += MOD - band(1, h);
        answer += MOD - band(0, h - 1);
        answer += band(1, h - 1);
        return answer % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt(), s = in.nextInt(), e = in.nextInt();
        System.out.println(countDays(n, h, s, e));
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
