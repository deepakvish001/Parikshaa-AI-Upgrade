import java.io.*;
import java.util.*;

public class Main {
    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long bestLadles(int n, long[] a) {
        List<long[]> primes = new ArrayList<>();
        long x = a[0];
        for (long p = 2; p * p <= x; p++) {
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            if (e > 0) primes.add(new long[] {p, e});
        }
        if (x > 1) primes.add(new long[] {x, 1});
        long best = 0;
        for (long y : a) best = common(best, y);
        // {g, gcd of the jars that g does not divide; 0 when there are none}
        List<long[]> choices = new ArrayList<>();
        choices.add(new long[] {1, 0});
        for (long[] f : primes) {
            long p = f[0];
            int e = (int) f[1];
            long[] low = new long[e + 1];
            for (long y : a) {
                int t = 0;
                long rest = y;
                while (t < e && rest % p == 0) {
                    rest /= p;
                    t++;
                }
                low[t] = common(low[t], y);  // viz: jar
            }
            int old = choices.size();
            long power = 1, away = 0;
            for (int t = 0; t < e; t++) {
                power *= p;
                away = common(away, low[t]);
                for (int i = 0; i < old; i++) {
                    long[] c = choices.get(i);
                    choices.add(new long[] {c[0] * power, common(c[1], away)});
                }
            }
        }
        for (long[] c : choices) if (c[1] > 0) best = Math.max(best, Math.min(c[0], c[1]));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(bestLadles(n, a));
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
