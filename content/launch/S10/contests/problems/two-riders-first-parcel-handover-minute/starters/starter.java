import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long inverseOf(long a, long m) {
        long old = a % m, cur = m, x = 1, y = 0;
        while (cur != 0) {
            long q = old / cur, r = old - q * cur, z = x - q * y;
            old = cur;
            cur = r;
            x = y;
            y = z;
        }
        return Math.floorMod(x, m);
    }

    // Return the earliest handover minute, or -1.
    static long firstHandover(long s, long a, long t, long b, long d) {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
