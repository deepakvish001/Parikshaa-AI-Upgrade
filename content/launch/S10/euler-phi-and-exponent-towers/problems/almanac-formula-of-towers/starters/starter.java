import java.io.*;
import java.util.*;

public class Main {
    static long phiOf(long n) {
        long result = n;
        for (long p = 2; p * p <= n; p++) {
            if (n % p != 0) continue;
            result -= result / p;
            while (n % p == 0) n /= p;
        }
        if (n > 1) result -= result / n;
        return result;
    }

    static long powMod(long b, long e, long mod) {
        long r = 1 % mod;
        b %= mod;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % mod;
            b = b * b % mod;
            e >>= 1;
        }
        return r;
    }

    static long almanacValue(long m, String[] tokens) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
