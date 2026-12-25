import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    // Return {x, y} modulo P, or {-1, -1}.
    static long[] farmPlots(long D, long s, long k) {
        long a0 = (long) Math.sqrt((double) D);
        while (a0 * a0 > D) a0--;
        while ((a0 + 1) * (a0 + 1) <= D) a0++;
        if (a0 * a0 == D) return new long[] {-1, -1};
        long m = 0, d = 1, a = a0;
        long oldX = 1, x1 = a0, oldY = 0, y1 = 1, r = 0;
        while (true) {
            m = d * a - m;
            d = (D - m * m) / d;
            a = (a0 + m) / d;
            r++;  // viz: term
            if (a == 2 * a0) break;
            long nx = (a * x1 + oldX) % P, ny = (a * y1 + oldY) % P;
            oldX = x1; x1 = nx;
            oldY = y1; y1 = ny;
        }
        long e;
        if (s == -1) {
            if (r % 2 == 0) return new long[] {-1, -1};
            e = 2 * k - 1;
        } else {
            e = r % 2 != 0 ? 2 * k : k;
        }
        long x = 1, y = 0;
        while (e != 0) {
            if ((e & 1) != 0) {
                long nx = (x * x1 + D % P * y % P * y1) % P;
                y = (x * y1 + y * x1) % P;
                x = nx;
            }
            long nx = (x1 * x1 + D % P * y1 % P * y1) % P;
            y1 = 2 * x1 * y1 % P;
            x1 = nx;
            e >>= 1;
        }
        return new long[] {x, y};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long D = in.nextLong(), s = in.nextLong(), k = in.nextLong();
            long[] res = farmPlots(D, s, k);
            System.out.println(res[0] < 0 ? "-1" : res[0] + " " + res[1]);
        }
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
