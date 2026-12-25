import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        b = (b % MOD + MOD) % MOD;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // up[i], down[i] are the weights at mark i, for i = 1..n-1. Return the answers for s = d..n-1.
    static long[] minutesUntilAlarm(int n, int d, long[] up, long[] down) {
        long[] fair = new long[n + 1], clock = new long[n + 1];
        long step = 1, fall = 0;
        fair[1] = 1;
        for (int i = 1; i < n; i++) {
            long ratio = down[i] * power(up[i], MOD - 2) % MOD;
            step = step * ratio % MOD;
            fall = (ratio * (fall - 1) - 1) % MOD;
            fair[i + 1] = (fair[i] + step) % MOD;
            clock[i + 1] = (clock[i] + fall) % MOD;  // viz: mark
        }
        long[] answer = new long[n + 1];
        for (int m = n - 1; m >= d; m--) {
            int low = m - d;
            long top = (fair[m] - fair[low]) * power(fair[m + 1] - fair[low], MOD - 2) % MOD;
            long time = (clock[m] - top * clock[m + 1] % MOD - (1 - top) * clock[low] % MOD) % MOD;
            answer[m] = ((time + top * answer[m + 1]) % MOD + MOD) % MOD;  // viz: high
        }
        return Arrays.copyOfRange(answer, d, n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        long[] up = new long[n], down = new long[n];
        for (int i = 1; i < n; i++) {
            up[i] = in.nextInt();
            down[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : minutesUntilAlarm(n, d, up, down)) out.append(x).append(' ');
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
