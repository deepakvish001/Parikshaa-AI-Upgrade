import java.io.*;
import java.util.*;

public class Main {
    static long commonDivisor(long x, long y) {
        while (y != 0) {
            long r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    static long lampsOn(long n, long a, long b, long c) {
        long ab = a / commonDivisor(a, b) * b;
        long ac = a / commonDivisor(a, c) * c;
        long abc = ab / commonDivisor(ab, c) * c;
        long afterTwo = n / a - n / ab;  // viz: two
        long third = n / c;              // viz: third
        long both = n / ac - n / abc;
        return afterTwo + third - 2 * both;  // viz: total
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong();
            long a = in.nextLong();
            long b = in.nextLong();
            long c = in.nextLong();
            out.append(lampsOn(n, a, b, c)).append('\n');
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
