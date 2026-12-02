import java.io.*;
import java.util.*;

public class Main {
    // Euclid: gcd(x, y) = gcd(y, x % y), and gcd(x, 0) = x. Both inputs are >= 0 here.
    static long euclid(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // d works exactly when d divides every a[i] - a[0]. So the answer is the gcd of those differences.
        long g = 0;  // gcd(0, x) = x, so 0 is the right start
        for (int i = 1; i < n; i++) {
            long diff = Math.abs(a[i] - a[0]);  // viz: diff
            g = euclid(g, diff);  // viz: gcd
        }
        // g = 0 means every difference is 0: all values are equal and every d works.
        System.out.println(g > 0 ? g : -1);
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
