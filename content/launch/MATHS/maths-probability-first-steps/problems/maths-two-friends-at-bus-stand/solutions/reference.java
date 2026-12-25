import java.io.*;
import java.util.*;

public class Main {
    static long badTwice(long h, long w) {
        long tall = Math.max(0, h);
        long out = Math.max(0, h - w);
        return tall * tall - out * out;
    }

    // Return {p, q}: the chance that they meet, in lowest terms.
    static long[] meetChance(long P, long Q, long a, long b) {
        long total = 2 * P * Q;
        long lateMeena = badTwice(Q - a, P);  // viz: meena
        long lateRavi = badTwice(P - b, Q);  // viz: ravi
        long good = total - lateMeena - lateRavi;
        long x = good, y = total;
        while (y != 0) {
            long r = x % y;
            x = y;
            y = r;
        }
        return new long[] {good / x, total / x};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long P = in.nextLong(), Q = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            long[] r = meetChance(P, Q, a, b);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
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
