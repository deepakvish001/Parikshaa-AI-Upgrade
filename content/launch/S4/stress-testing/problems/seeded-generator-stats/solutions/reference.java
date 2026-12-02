import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), A = in.nextLong(), C = in.nextLong(), x = in.nextLong();
        long lo = in.nextLong(), hi = in.nextLong();
        final long M = 2147483647L;  // 2^31 - 1
        long width = hi - lo + 1;    // up to 2 * 10^9 + 1: long
        long mn = hi, mx = lo, s = 0;
        for (long i = 1; i <= n; i++) {
            x = (A * x + C) % M;  // A * x < 2^62, fits in a long
            long v = lo + x % width;
            if (v < mn) mn = v;
            if (v > mx) mx = v;
            s += v;  // viz: step
        }
        System.out.println(mn + " " + mx + " " + s);  // viz: done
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
