import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] xs = new int[q];
        int m = 1;
        for (int i = 0; i < q; i++) {
            xs[i] = in.nextInt();
            m = Math.max(m, xs[i]);
        }
        // spf[v] = the smallest prime factor of v. It starts as v itself, which is right for primes.
        int[] spf = new int[m + 1];
        for (int v = 0; v <= m; v++) spf[v] = v;
        for (long p = 2; p * p <= m; p++) {
            if (spf[(int) p] == p) {  // p is prime
                for (long j = p * p; j <= m; j += p) {
                    if (spf[(int) j] == j) spf[(int) j] = (int) p;  // only the smallest prime writes
                }
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int x = xs[i];
            if (x == 1) {
                out.append("1\n");  // viz: one
                continue;
            }
            boolean first = true;
            while (x > 1) {
                int p = spf[x];
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                if (!first) out.append(' ');
                first = false;
                out.append(p).append('^').append(e);  // viz: factor
            }
            out.append('\n');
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
