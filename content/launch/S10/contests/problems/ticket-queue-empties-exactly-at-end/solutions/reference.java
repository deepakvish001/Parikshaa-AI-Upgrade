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
        int limit = 1;
        for (int[] c : cases) limit = Math.max(limit, c[0]);
        boolean[] composite = new boolean[limit + 1];
        int[] primes = new int[limit + 1];
        int count = 0;
        for (long p = 2; p <= limit; p++) {
            if (composite[(int) p]) continue;
            primes[count++] = (int) p;
            for (long x = p * p; x <= limit; x += p) composite[(int) x] = true;
        }
        long[] answers = new long[cases.length];
        for (int i = 0; i < cases.length; i++) {
            int n = cases[i][0], s = cases[i][1], k = cases[i][2];
            if (n < s || (n - s) % (k + 1) != 0) continue;
            int a = (n - s) / (k + 1);
            long stay = binomialMod(n - 1, a, mod, primes, count);
            long early = binomialMod(n - 1, a - 1, mod, primes, count);
            answers[i] = Math.floorMod(stay - k * early, mod);  // viz: join
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long mod = in.nextLong();
        int[][] cases = new int[q][3];
        for (int[] c : cases)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        for (long x : countLogs(cases, mod)) System.out.println(x);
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
