import java.io.*;
import java.util.*;

public class Main {
    static long boxes(long x, long k) {
        int d = 0;
        while ((x >> d) > k) d++;
        long extra = (x >> d) == k ? x & ((1L << d) - 1) : 0;
        return (1L << d) + extra;
    }

    // Return {box number, laddoos in it} for laddoo p.
    static long[] findBox(long n, long k, long p) {
        long before = 0;
        while (n > k) {
            long left = n - n / 2;  // viz: cut
            if (p <= left) {
                n = left;
            } else {
                before += boxes(left, k);  // viz: right
                p -= left;
                n -= left;
            }
        }
        return new long[] {before + 1, n};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            long p = in.nextLong();
            long[] a = findBox(n, k, p);
            out.append(a[0]).append(' ').append(a[1]).append('\n');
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
