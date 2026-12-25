import java.io.*;
import java.util.*;

public class Main {
    static long powerIn(long x, long p) {
        long total = 0;
        while (x > 0) {
            x /= p;
            total += x;
        }
        return total;
    }

    static long binomialMod(int top, int r, long mod, int[] primes, int count) {
        if (r < 0 || r > top) return 0;
        long value = 1 % mod;
        for (int i = 0; i < count && primes[i] <= top; i++) {
            int p = primes[i];
            long e = powerIn(top, p) - powerIn(r, p) - powerIn(top - r, p);  // viz: prime
            for (long j = 0; j < e; j++) value = value * p % mod;
        }
        return value;
    }

    // cases[i] = {n, s, k}. Return the answers modulo mod.
    static long[] countLogs(int[][] cases, long mod) {
        // TODO: your code here
        return new long[cases.length];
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
