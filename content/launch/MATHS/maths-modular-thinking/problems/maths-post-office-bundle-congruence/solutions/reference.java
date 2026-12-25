import java.io.*;
import java.util.*;

public class Main {
    // Return {count of x in lo..hi with a*x % m == b, smallest such x or -1}.
    static long[] solveBundles(long a, long b, long m, long lo, long hi) {
        long oldR = a % m, r = m, oldS = 1, s = 0;
        while (r != 0) {
            long q = oldR / r;
            long nextR = oldR - q * r;  // viz: gcd
            oldR = r;
            r = nextR;
            long nextS = oldS - q * s;
            oldS = s;
            s = nextS;
        }
        long g = oldR;
        if (b % g != 0) return new long[] {0, -1};
        long step = m / g;
        long x0 = (b / g) * Math.floorMod(oldS, step) % step;
        long first = lo + Math.floorMod(x0 - lo, step);
        if (first > hi) return new long[] {0, -1};
        return new long[] {(hi - first) / step + 1, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), m = in.nextLong();
            long lo = in.nextLong(), hi = in.nextLong();
            long[] answer = solveBundles(a, b, m, lo, hi);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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
