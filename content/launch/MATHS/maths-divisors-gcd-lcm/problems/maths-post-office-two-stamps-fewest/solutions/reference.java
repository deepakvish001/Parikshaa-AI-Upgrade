import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest number of stamps that make exactly c, or -1.
    static long fewestStamps(long a, long b, long c) {
        if (a < b) { long swap = a; a = b; b = swap; }
        long r0 = a, r1 = b, s0 = 1, s1 = 0;
        while (r1 != 0) {
            long q = r0 / r1;
            long r = r0 - q * r1, s = s0 - q * s1;
            r0 = r1; r1 = r; s0 = s1; s1 = s;  // viz: euclid
        }
        if (c % r0 != 0) return -1;
        long step = b / r0;
        long x = (c / r0) % step * ((s0 % step + step) % step) % step;
        long most = c / a;
        if (x > most) return -1;
        x += (most - x) / step * step;
        return x + (c - a * x) / b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            out.append(fewestStamps(a, b, c)).append('\n');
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
