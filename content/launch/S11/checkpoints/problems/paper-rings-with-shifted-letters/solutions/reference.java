import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long common(long a, long b) {
        return b == 0 ? a : common(b, a % b);
    }

    // The number of different messages modulo 1000000007.
    static long ringCount(long n, long k) {
        long[] length = new long[5000], phi = new long[5000];
        length[0] = 1;
        phi[0] = 1;
        int size = 1;
        long left = n;
        for (long p = 2; left > 1; p++) {
            if (p * p > left) p = left;
            if (left % p != 0) continue;
            int old = size;
            long step = 1;
            while (left % p == 0) {
                left /= p;
                step *= p;
                for (int i = 0; i < old; i++) {
                    length[size] = length[i] * step;
                    phi[size] = phi[i] * (step / p * (p - 1));
                    size++;
                }
            }
        }
        long total = 0;
        for (int i = 0; i < size; i++) {
            long moves = phi[i] % MOD * (common(length[i], k) % MOD) % MOD;
            total = (total + moves * power(k, n / length[i])) % MOD;  // viz: add
        }
        return total * power(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long n = in.nextLong(), k = in.nextLong();
            System.out.println(ringCount(n, k));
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
