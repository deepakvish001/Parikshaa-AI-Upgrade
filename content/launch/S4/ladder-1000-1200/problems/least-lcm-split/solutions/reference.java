import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        // Primes up to 31623 (31623^2 > 10^9) with a sieve: trial division by primes only.
        final int LIM = 31623;
        boolean[] composite = new boolean[LIM + 1];
        int[] primes = new int[LIM];
        int cnt = 0;
        for (int i = 2; i <= LIM; i++) {
            if (composite[i]) continue;
            primes[cnt++] = i;
            for (long j = (long) i * i; j <= LIM; j += i) composite[(int) j] = true;
        }
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            // p = the smallest prime factor of n (n itself if no prime up to sqrt(n) divides it).
            long p = n;
            for (int k = 0; k < cnt; k++) {
                long q = primes[k];
                if (q * q > n) break;
                if (n % q == 0) {
                    p = q;
                    break;
                }
            }
            long bestA = n / p;  // viz: found
            // a = n / p divides b = n - a, so the first common beat is b itself.
            long a = bestA;
            long b = n - a;
            out.append(b).append(' ').append(a).append(' ').append(b).append('\n');  // viz: pair
        }
        System.out.print(out);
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
