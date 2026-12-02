import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // x^10 mod MOD with 3 squarings and 1 multiplication: x^10 = x^8 * x^2.
    static long tenthPower(long x) {
        long x2 = x * x % MOD;
        long x4 = x2 * x2 % MOD;
        long x8 = x4 * x4 % MOD;
        return x8 * x2 % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long a = in.nextLong() % MOD;
            String b = in.next();
            // pw[d] = a^d mod MOD for every digit d, so a^d costs 1 lookup.
            long[] pw = new long[10];
            pw[0] = 1;
            for (int d = 1; d < 10; d++) pw[d] = pw[d - 1] * a % MOD;
            // Horner on the digits: if r = a^p, then a^(10p + d) = r^10 * a^d.
            // r and pw[d] are below MOD, so every product stays below about 10^18.
            long r = 1;
            for (int j = 0; j < b.length(); j++) {
                int d = b.charAt(j) - '0';
                r = tenthPower(r) * pw[d] % MOD;  // viz: digit
            }
            out.append(r).append('\n');  // viz: answer
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
