import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007;

    static long power(long base, long e) {
        long r = 1;
        for (base %= MOD; e > 0; e >>= 1, base = base * base % MOD) {
            if ((e & 1) == 1) r = r * base % MOD;
        }
        return r;
    }

    // Return the number of necklaces with 1..a red and 1..b blue beads, modulo MOD.
    static long countNecklaces(int a, int b) {
        long[] fact = new long[Math.max(2 * b, 7) + 1];
        fact[0] = 1;
        for (int i = 1; i < fact.length; i++) fact[i] = fact[i - 1] * i % MOD;
        int top = Math.max(a, b), most = Math.min(a, b);
        long[] under = new long[top + 1];  // under[i] = 1 / i!
        long[] inverse = new long[top + 1];
        long[] ones = new long[top + 1];
        under[top] = power(fact[top], MOD - 2);
        for (int i = top; i >= 1; i--) under[i - 1] = under[i] * i % MOD;
        for (int i = 1; i <= top; i++) {
            inverse[i] = under[i] * fact[i - 1] % MOD;
            ones[i] = (ones[i - 1] + inverse[i]) % MOD;
        }
        int[] phi = new int[most + 1];
        for (int i = 0; i <= most; i++) phi[i] = i;
        for (int p = 2; p <= most; p++) {
            if (phi[p] != p) continue;
            for (int j = p; j <= most; j += p) phi[j] -= phi[j] / p;
        }
        long total = 0;
        for (int g = 1; g <= most; g++) {
            int y = b / g;
            long rows = 0;
            for (int x = a / g; x >= 1; x--) {
                rows = (rows + fact[x + y] * (under[x] * inverse[x] % MOD)) % MOD;  // viz: rows
            }
            rows = (rows * under[y] - ones[a / g] + MOD) % MOD;
            total = (total + phi[g] * inverse[g] % MOD * rows) % MOD;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(countNecklaces(a, b));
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
