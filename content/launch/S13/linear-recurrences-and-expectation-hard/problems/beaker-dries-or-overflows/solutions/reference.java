import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // x^n modulo x^order = sum tail[e] * x^e
    static long[] powerOfX(long n, long[] tail) {
        int order = tail.length;
        long[] r = new long[order];
        r[0] = 1;
        for (int b = 63 - Long.numberOfLeadingZeros(n); b >= 0; b--) {
            long[] square = new long[2 * order];
            int shift = (int) (n >> b & 1);
            for (int i = 0; i < order; i++)
                for (int j = 0; j < order; j++) square[i + j + shift] = (square[i + j + shift] + r[i] * r[j]) % MOD;
            for (int e = 2 * order - 1; e >= order; e--)
                for (int j = 0; j < order; j++) square[e - order + j] = (square[e - order + j] + square[e] * tail[j]) % MOD;
            r = Arrays.copyOf(square, order);  // viz: bit
        }
        return r;
    }

    // f(y) = far[0] * c + far[1], where c is the value at N - 1 drops
    static long[] far(long y, int k, long total, long[] tail) {
        long[] r = powerOfX(y + k - 1, tail);
        long second = r[k + 1] * total % MOD;
        return new long[] {(r[k] + second) % MOD, (MOD - second) % MOD};
    }

    // w[0] is the weight of losing one drop, w[j] of gaining j drops. Return the answers.
    static long[] expectedMinutes(long N, long[] w, long[] starts) {
        int k = w.length - 1, order = k + 2;
        long inv = power(w[0], MOD - 2), total = 0;
        for (long x : w) total += x;
        total = total % MOD * inv % MOD;
        // f(y) = value at N - y drops:  f(y+1) = total * f(y) - sum w[j]/w[0] * f(y-j) - total
        long[] plain = new long[k + 3], tail = new long[order];
        plain[0] = 1;
        plain[1] = (MOD - total) % MOD;
        for (int j = 1; j <= k; j++) plain[j + 1] = w[j] * inv % MOD;
        for (int i = 1; i <= order; i++) tail[order - i] = (plain[i - 1] - plain[i] + MOD) % MOD;
        long[] edge = far(N, k, total, tail);
        long c = (MOD - edge[1]) % MOD * power(edge[0], MOD - 2) % MOD;
        long[] answer = new long[starts.length];
        for (int t = 0; t < starts.length; t++) {
            long[] here = far(N - starts[t], k, total, tail);
            answer[t] = (here[0] * c + here[1]) % MOD;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long N = in.nextLong();
        int k = in.nextInt(), q = in.nextInt();
        long[] w = new long[k + 1], starts = new long[q];
        for (int i = 0; i <= k; i++) w[i] = in.nextLong();
        for (int i = 0; i < q; i++) starts[i] = in.nextLong();
        for (long x : expectedMinutes(N, w, starts)) System.out.println(x);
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
