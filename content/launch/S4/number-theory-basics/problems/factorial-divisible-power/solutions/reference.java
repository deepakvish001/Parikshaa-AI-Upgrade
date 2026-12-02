import java.io.*;
import java.util.*;

public class Main {
    static final int LIMIT = 1000000;   // m <= 10^12, so every prime we must try is at most 10^6

    // how many factors p are in n! = n / p + n / p^2 + ..., without ever forming p^i
    static long powerInFactorial(long n, long p) {
        long count = 0;
        while (n > 0) {
            n /= p;
            count += n;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        boolean[] composite = new boolean[LIMIT + 1];
        int[] primes = new int[80000];
        int pc = 0;
        for (int i = 2; i <= LIMIT; i++) {
            if (composite[i]) continue;
            primes[pc++] = i;
            for (long j = (long) i * i; j <= LIMIT; j += i) composite[(int) j] = true;
        }
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong(), m = in.nextLong();
            // factorize m by the sieved primes up to sqrt(m)
            long[] fp = new long[40];
            int[] fe = new int[40];
            int fc = 0;
            long x = m;
            for (int k = 0; k < pc; k++) {
                long p = primes[k];
                if (p * p > x) break;
                if (x % p == 0) {
                    int e = 0;
                    while (x % p == 0) {
                        x /= p;
                        e++;
                    }
                    fp[fc] = p;
                    fe[fc++] = e;
                }
            }
            if (x > 1) {   // the leftover is 1 prime, maybe above 10^6
                fp[fc] = x;
                fe[fc++] = 1;
            }
            long best = -1;
            for (int k = 0; k < fc; k++) {
                long cnt = powerInFactorial(n, fp[k]);
                if (best == -1 || cnt / fe[k] < best) {
                    best = cnt / fe[k];   // viz: factor
                }
            }
            out.append(best).append('\n');   // viz: answer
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
