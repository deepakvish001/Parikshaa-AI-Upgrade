import java.io.*;
import java.util.*;

// Mistake: sieves only up to 10^5, then calls whatever is left a prime. For x = p * q with both
// primes above 10^5 (999962000357 = 999979 * 999983), the leftover is not a prime at all.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        final int LIM = 100000;
        boolean[] composite = new boolean[LIM + 1];
        int[] primes = new int[LIM];
        int cnt = 0;
        for (int i = 2; i <= LIM; i++) {
            if (composite[i]) continue;
            primes[cnt++] = i;
            for (long j = (long) i * i; j <= LIM; j += i) composite[(int) j] = true;
        }
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            long x = in.nextLong(), orig = x, d = 1;
            StringBuilder parts = new StringBuilder();
            for (int k = 0; k < cnt; k++) {
                long p = primes[k];
                if (p * p > orig) break;
                if (x % p != 0) continue;
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                parts.append(' ').append(p).append('^').append(e);
                d *= e + 1;
            }
            if (x > 1) {
                parts.append(' ').append(x).append("^1");
                d *= 2;
            }
            out.append(d).append(parts).append('\n');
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
