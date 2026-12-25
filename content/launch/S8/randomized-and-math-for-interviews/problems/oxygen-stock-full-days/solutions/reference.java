import java.io.*;
import java.util.*;

public class Main {
    // Return the largest k with k*a + d*k*(k-1)/2 <= b.
    static long fullDays(long a, long d, long b) {
        long lo = 0, hi = b / a;
        if (d > 0) hi = Math.min(hi, 2000000000L);
        while (lo < hi) {
            long mid = (lo + hi + 1) / 2;
            boolean fits = d == 0 || mid * (mid - 1) / 2 <= (b - mid * a) / d;  // viz: try
            if (fits) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), d = in.nextLong(), b = in.nextLong();
            out.append(fullDays(a, d, b)).append('\n');
        }
        System.out.print(out);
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
