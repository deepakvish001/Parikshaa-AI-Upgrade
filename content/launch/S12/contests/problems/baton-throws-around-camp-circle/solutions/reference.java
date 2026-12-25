import java.io.*;
import java.util.*;

public class Main {
    static long common(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // n scouts in a circle, a is the card. Return how many scouts ever hold the baton.
    static long holders(long n, long[] a) {
        long total = 0;
        for (long x : a) total = (total + x) % n;
        long g = common(total, n);
        long[] seen = new long[a.length];
        long at = 0;
        for (int i = 0; i < a.length; i++) {
            seen[i] = at % g;  // viz: mark
            at = (at + a[i]) % n;
        }
        Arrays.sort(seen);
        long different = 1;
        for (int i = 1; i < seen.length; i++) if (seen[i] != seen[i - 1]) different++;
        return different * (n / g);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int m = in.nextInt();
        long[] a = new long[m];
        for (int i = 0; i < m; i++) a[i] = in.nextLong();
        System.out.println(holders(n, a));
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
