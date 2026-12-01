import java.io.*;
import java.util.*;

// Mistake: no sieve. Every query tests 2..n again by trial division. With 10^5 queries of
// n = 10^6 that is about 10^5 * 10^6 = 10^11 numbers to test.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int n = in.nextInt();
            int c = 0;
            for (int x = 2; x <= n; x++) {
                boolean ok = true;
                for (int d = 2; (long) d * d <= x; d++) {
                    if (x % d == 0) { ok = false; break; }
                }
                if (ok) c++;
            }
            out.append(c).append('\n');
        }
        System.out.print(out);
    }
}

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
