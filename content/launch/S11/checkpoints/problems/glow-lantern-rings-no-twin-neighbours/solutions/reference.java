import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long x, long e) {
        long out = 1;
        for (x %= MOD; e > 0; e >>= 1) {
            if ((e & 1) == 1) out = out * x % MOD;
            x = x * x % MOD;
        }
        return out;
    }
    // Return the number of designs for n lanterns and k colours, modulo 1000000007.
    static long lanternRings(int n, int k) {
        int[] primes = new int[32];
        int size = 0, left = n;
        for (int p = 2; (long) p * p <= left; p++) {
            if (left % p != 0) continue;
            primes[size++] = p;
            while (left % p == 0) left /= p;
        }
        if (left > 1) primes[size++] = left;
        long total = 0;
        for (int i = 1; (long) i * i <= n; i++) {
            if (n % i != 0) continue;
            for (int d : new int[] {i, n / i}) {
                int m = n / d;
                for (int j = 0; j < size; j++)
                    if (m % primes[j] == 0) m -= m / primes[j];
                long fixedRings = (power(k - 1, d) + (d % 2 == 0 ? k - 1 : MOD - (k - 1))) % MOD;
                total = (total + m * fixedRings) % MOD;  // viz: turn
                if (i == n / i) break;
            }
        }
        if (n % 2 == 0) total = (total + (long) (n / 2) * k % MOD * power(k - 1, n / 2)) % MOD;
        return total * power(2L * n, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            System.out.println(lanternRings(n, k));
        }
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
