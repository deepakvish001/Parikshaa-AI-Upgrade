import java.io.*;
import java.util.*;

public class Main {
    static long common(long x, long y) {
        while (y != 0) {
            long r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    // Smallest n with p/q = m / b^n for a whole m, or -1.
    static int levelsNeeded(long p, long q, long b) {
        q /= common(q, p);
        int levels = 0;
        long g = common(q, b);
        while (g > 1) {
            q /= g;  // viz: cut
            levels++;
            g = common(q, b);
        }
        return q == 1 ? levels : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder all = new StringBuilder();
        while (t-- > 0) {
            long p = in.nextLong();
            long q = in.nextLong();
            long b = in.nextLong();
            all.append(levelsNeeded(p, q, b)).append('\n');
        }
        System.out.print(all);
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
