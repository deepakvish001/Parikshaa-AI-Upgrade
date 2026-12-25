import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    // Return the number of sub-crystals that are not enlarged, thinness at most n, modulo P.
    static long countSubCrystals(long n) {
        final long INV3 = 333333336L;
        int size = (int) Math.min(n, (long) (0.5 * Math.pow(n, 2.0 / 3)) + 40);
        long[] sigma = new long[size + 1];  // sums of divisors, then their prefix sums
        for (int i = 1; i <= size; i++)
            for (int j = i; j <= size; j += i) sigma[j] += i;
        for (int i = 1; i <= size; i++) sigma[i] = (sigma[i] + sigma[i - 1]) % P;
        int far = (int) (n / size);
        long[] big = new long[far + 1];  // big[j]: the prefix sum of sigma up to n / j
        for (int j = 1; j <= far; j++) {
            long x = n / j, s = (long) Math.sqrt((double) x);
            while (s * s > x) s--;
            while ((s + 1) * (s + 1) <= x) s++;
            long value = 0;
            for (long i = 1; i <= s; i++) {
                long q = x / i;
                value += (q * (q + 1) / 2 + i * q) % P;
            }
            value %= P;
            big[j] = (value + P - s * (s + 1) / 2 % P * s % P) % P;
        }
        int cube = 1;
        while ((long) (cube + 1) * (cube + 1) * (cube + 1) <= n) cube++;
        int[] mu = new int[cube + 1];
        mu[1] = 1;
        for (int i = 1; i <= cube; i++)
            for (int j = 2 * i; j <= cube; j += i) mu[j] -= mu[i];
        long total = 0;
        for (int k = 1; k <= cube; k++) {
            if (mu[k] == 0) continue;
            long k3 = (long) k * k * k, m = n / k3, before = 0;
            for (long left = 1; left <= m; ) {
                long v = m / left, right = m / v;
                long upto = right * (right + 1) / 2 % P * (2 * right + 1) % P * INV3 % P;
                long inner = v <= size ? sigma[(int) v] : big[(int) (k3 * left)];
                total = (total + mu[k] * ((upto - before + P) % P * inner % P) + P) % P;  // viz: block
                before = upto;
                left = right + 1;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countSubCrystals(in.nextLong()));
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
