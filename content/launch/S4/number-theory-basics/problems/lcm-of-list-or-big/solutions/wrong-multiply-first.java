import java.io.*;
import java.util.*;

// Mistake: lcm = cur * x / g, multiplying first. Once cur is large, cur * x passes 2^63 and the
// long wraps around, so the division by g works on a wrong number.
public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        final long LIMIT = 1000000000000000000L;
        int n = in.nextInt();
        long cur = 1;
        boolean big = false;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            if (big) continue;
            long g = gcdOf(cur, x);
            cur = cur * x / g;
            if (cur > LIMIT) big = true;
        }
        System.out.println(big ? "BIG" : String.valueOf(cur));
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
