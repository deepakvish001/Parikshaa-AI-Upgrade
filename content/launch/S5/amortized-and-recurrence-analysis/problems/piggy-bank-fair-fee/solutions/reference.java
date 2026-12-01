import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        while (y != 0) {
            long r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    // Smallest fee P with P * i >= S(i) for every i <= n, as a reduced fraction {num, den}.
    // Between growths S(i) / i only falls, and at the growth pushes it only rises, so the answer is
    // S(i) / i at the LAST growth push (or 1 if none). copies < 2 * 10^18 and spent < 3 * 10^18 fit.
    static long[] fairFee(long n, long c, long f) {
        long num = 1, den = 1;
        long cap = c;
        long copies = 0;
        while (cap <= n - 1) {
            // push number cap + 1 finds the array full: it copies cap tokens, then writes its own
            copies += cap;
            long i = cap + 1;
            long spent = i + copies;
            num = spent;
            den = i;  // viz: grow
            if (cap > (n - 1) / f) break;  // cap * f would pass n - 1 (and might overflow)
            cap *= f;
        }
        long g = gcdOf(num, den);
        num /= g;
        den /= g;
        return new long[] {num, den};  // viz: fee
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), c = in.nextLong(), f = in.nextLong();
            long[] r = fairFee(n, c, f);
            out.append(r[0]).append('/').append(r[1]).append('\n');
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
