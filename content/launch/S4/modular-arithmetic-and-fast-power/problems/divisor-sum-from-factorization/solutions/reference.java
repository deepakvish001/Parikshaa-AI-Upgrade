import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^exp mod MOD by binary exponentiation. base < MOD after the first line, so every product
    // is below about 1.000000014 * 10^18, which fits in long (up to about 9.22 * 10^18).
    static long powerMod(long base, long exp) {
        long result = 1;
        base %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long cnt = 1, total = 1;   // number and sum of divisors, modulo MOD
        for (int i = 0; i < m; i++) {
            long p = in.nextLong(), e = in.nextLong();
            cnt = cnt * ((e + 1) % MOD) % MOD;               // viz: count
            long b = p % MOD;                                // reduce p before any multiply
            long term;
            if (b == 1) {
                term = (e + 1) % MOD;                        // e + 1 terms, each 1 modulo MOD
            } else {
                long top = (powerMod(b, e + 1) - 1 + MOD) % MOD;
                long inv = powerMod((b - 1 + MOD) % MOD, MOD - 2);   // Fermat inverse of b - 1
                term = top * inv % MOD;
            }
            total = total * term % MOD;                      // viz: sum
        }
        System.out.print(cnt + "\n" + total + "\n");
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
