import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // Return {presses, ways}, or {-1, 0} when the row can never be dark.
    static long[] darkPlan(String s) {
        int n = s.length();
        long[] fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        int first = -1;
        long total = 0, divisor = 1, inside = 1;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '1') {  // viz: lamp
                if (first < 0) {
                    first = i;
                } else {
                    int length = i - first;
                    total += length;
                    divisor = divisor * fact[length] % MOD;
                    inside = inside * power(2, length - 1) % MOD;
                    first = -1;
                }
            }
        }
        if (first >= 0) return new long[] {-1, 0};
        return new long[] {total, fact[(int) total] * power(divisor, MOD - 2) % MOD * inside % MOD};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] answer = darkPlan(in.next());
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
