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
        final long MOD = 998244353;
        long x = a[0];
        // one entry for each divisor g built so far: the gcd of the jars that g does not divide, 0 when there are none
        long[] forced = {0};
        for (long p = 2; p <= 1000; p++) {
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            if (e == 0) continue;
            long[] low = new long[e + 1];  // low[t]: gcd of the jars with exactly t factors p; low[e]: with e or more
            for (int i = 1; i < n; i++) {
                long y = a[i], rest = y;
                int t = 0;
                while (t < e && rest % p == 0) {
                    rest /= p;
                    t++;
                }
                low[t] = common(low[t], y);  // viz: jar
            }
            int old = forced.length, total = old;
            forced = Arrays.copyOf(forced, old * (e + 1));
            long away = 0;
            for (int t = 0; t < e; t++) {
                away = common(away, low[t]);
                for (int i = 0; i < old; i++) forced[total++] = common(forced[i], away);
            }
        }
        long biggest = 0;
        for (int i = 1; i < n; i++) biggest = Math.max(biggest, a[i]);
        long sum = 0;
        for (long h : forced) sum = (sum + (h > 0 ? h : biggest)) % MOD;
        return sum;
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
