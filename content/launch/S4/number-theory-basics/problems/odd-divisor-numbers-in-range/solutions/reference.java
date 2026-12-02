import java.io.*;
import java.util.*;

public class Main {
    // floor(sqrt(x)) for 0 <= x <= 10^18, exactly. The double guess can be off by 1 near 10^18,
    // so it is corrected with exact long squares (s + 1 <= 10^9 + 1, so no overflow).
    static long isqrtExact(long x) {
        long s = (long) Math.sqrt((double) x);
        while (s > 0 && s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        return s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long l = in.nextLong(), r = in.nextLong();
            // Only perfect squares have an odd number of divisors.
            long hi = isqrtExact(r);  // viz: hi
            long lo = isqrtExact(l - 1);  // viz: lo
            long ans = hi - lo;
            out.append(ans).append('\n');  // viz: answer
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
