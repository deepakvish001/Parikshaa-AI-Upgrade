import java.io.*;
import java.util.*;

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
        final long LIMIT = 1000000000000000000L;  // 10^18
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long cur = 1;  // the lcm of the periods read so far, always <= 10^18
        boolean big = false;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            long g = gcdOf(cur, x);
            long step = x / g;  // viz: step
            // lcm(cur, x) = cur * step. Divide first, never multiply first: cur * x can pass 2^63.
            if (cur > LIMIT / step) {
                big = true;
                break;  // the lcm never shrinks, so the answer is BIG
            }
            cur = cur * step;  // viz: grow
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
