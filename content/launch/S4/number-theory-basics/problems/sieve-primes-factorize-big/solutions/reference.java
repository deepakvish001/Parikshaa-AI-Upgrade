import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[] xs = new long[q];
        long mx = 1;
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextLong();
            mx = Math.max(mx, xs[i]);
        }
        // Sieve of Eratosthenes up to the square root of the largest x (at most 10^6).
        int lim = 2;
        while ((long) (lim + 1) * (lim + 1) <= mx) lim++;
        boolean[] composite = new boolean[lim + 1];
        int[] primes = new int[lim + 1];
        int cnt = 0;
        for (int i = 2; i <= lim; i++) {
            if (composite[i]) continue;
            primes[cnt++] = i;
            for (long j = (long) i * i; j <= lim; j += i) composite[(int) j] = true;
        }
        StringBuilder out = new StringBuilder();
        for (long x : xs) {
            long orig = x;
            StringBuilder parts = new StringBuilder();
            long d = 1;
            for (int k = 0; k < cnt; k++) {
                long p = primes[k];
                if (p * p > orig) break;  // only primes up to sqrt(x) can be small factors
                if (x % p != 0) continue;
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                parts.append(' ').append(p).append('^').append(e);
                d *= e + 1;  // viz: factor
            }
            if (x > 1) {
                // every prime factor of what is left is above sqrt(x), so it is 1 prime
                parts.append(' ').append(x).append("^1");
                d *= 2;  // viz: left
            }
            out.append(d).append(parts).append('\n');  // viz: line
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
