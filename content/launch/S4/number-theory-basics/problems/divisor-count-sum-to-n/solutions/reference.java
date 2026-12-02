import java.io.*;
import java.util.*;

public class Main {
    // The largest s with s * s <= n, exact for n up to 10^12 (and far beyond).
    static long isqrt(long n) {
        long s = (long) Math.sqrt((double) n);
        while (s > 0 && s * s > n) s--;
        while ((s + 1) * (s + 1) <= n) s++;
        return s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong();
            // Sum of d(1..n) = number of pairs (k, m) with k * m <= n.
            // Count the pairs with k <= s and the pairs with m <= s (s = isqrt(n)),
            // then remove the s * s pairs where both are <= s, counted twice.
            long s = isqrt(n);   // viz: root
            long half = 0;
            for (long k = 1; k <= s; k++) half += n / k;
            long ans = 2 * half - s * s;
            out.append(ans).append('\n');   // viz: answer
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
