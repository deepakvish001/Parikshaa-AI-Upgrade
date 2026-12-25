import java.io.*;
import java.util.*;

public class Main {
    // Return {number of pairs, smallest b - a}, or {0, -1}.
    static long[] routePairs(long g, long l, long lo, long hi) {
        if (l % g != 0) return new long[] {0, -1};
        long n = l / g;
        long found = 0, gap = -1;
        for (long p = 1; p * p <= n; p++) {
            if (n % p == 0) {  // viz: try
                long q = n / p;
                long x = p, y = q;
                while (y != 0) {
                    long r = x % y;
                    x = y; y = r;
                }
                if (x == 1 && lo <= g * p && g * q <= hi) {
                    found++;
                    gap = g * (q - p);
                }
            }
        }
        return new long[] {found, gap};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long g = in.nextLong(), l = in.nextLong(), lo = in.nextLong(), hi = in.nextLong();
        long[] answer = routePairs(g, l, lo, hi);
        System.out.println(answer[0] + " " + answer[1]);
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
