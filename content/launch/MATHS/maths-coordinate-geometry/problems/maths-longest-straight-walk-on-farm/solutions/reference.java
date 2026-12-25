import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // Return {steps, dx, dy} of the longest straight stretch.
    static long[] longestStraight(long[] x, long[] y) {
        long best = 0, run = 0, bx = 0, by = 0, lx = 0, ly = 0;
        for (int i = 1; i < x.length; i++) {
            long dx = x[i] - x[i - 1], dy = y[i] - y[i - 1];
            long g = gcd(Math.abs(dx), Math.abs(dy));
            dx /= g;
            dy /= g;
            run = (dx == lx && dy == ly) ? run + 1 : 1;  // viz: walk
            lx = dx;
            ly = dy;
            if (run > best) {
                best = run;
                bx = dx;
                by = dy;
            }
        }
        return new long[] {best, bx, by};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] r = longestStraight(x, y);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
