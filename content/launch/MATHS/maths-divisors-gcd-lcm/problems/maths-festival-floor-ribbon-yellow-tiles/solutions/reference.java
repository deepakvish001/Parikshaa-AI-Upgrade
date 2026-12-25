import java.io.*;
import java.util.*;

public class Main {
    // Return the number of yellow tiles the ribbon crosses on an n by m floor.
    static long yellowTiles(long n, long m) {
        long x = n, y = m;
        while (y != 0) {
            long r = x % y;
            x = y; y = r;  // viz: gcd
        }
        long total = n / x + m / x;
        if (total % 2 == 0) return x * total / 2;
        return x * (total - 1) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), m = in.nextLong();
            out.append(yellowTiles(n, m)).append('\n');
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
