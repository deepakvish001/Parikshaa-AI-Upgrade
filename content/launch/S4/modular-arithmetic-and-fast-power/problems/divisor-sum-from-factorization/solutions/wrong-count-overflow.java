import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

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

    // Bug: multiplies the count by e + 1 before reducing e + 1. With e up to 10^18 the product
    // cnt * (e + 1) is up to about 10^27, far past 2^63 - 1, and it wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long cnt = 1, total = 1;
        for (int i = 0; i < m; i++) {
            long p = in.nextLong(), e = in.nextLong();
            cnt = cnt * (e + 1) % MOD;
            long b = p % MOD;
            long term;
            if (b == 1) {
                term = (e + 1) % MOD;
            } else {
                long top = (powerMod(b, e + 1) - 1 + MOD) % MOD;
                term = top * powerMod((b - 1 + MOD) % MOD, MOD - 2) % MOD;
            }
            total = total * term % MOD;
        }
        System.out.print(cnt + "\n" + total + "\n");
    }
}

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
