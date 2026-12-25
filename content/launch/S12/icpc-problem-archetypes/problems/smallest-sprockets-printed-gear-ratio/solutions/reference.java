import java.io.*;
import java.util.*;

public class Main {
    // The printed value is x / 10^d. Return {p, q}.
    static long[] smallestGear(long x, int d) {
        long den = 2;
        for (int i = 0; i < d; i++) den *= 10;
        long a = 2 * x - 1, b = den, c = 2 * x + 1, e = den;
        boolean lowClosed = true;
        long[] wholes = new long[200];
        int depth = 0;
        long first;
        while (true) {
            // an upper end with denominator 0 means "no upper end"
            first = lowClosed ? (a + b - 1) / b : a / b + 1;
            boolean inside = e == 0;
            if (!inside) {
                long top = Math.multiplyHigh(first, e) == 0 && first * e >= 0 ? first * e : Long.MAX_VALUE;
                inside = lowClosed ? top < c : top <= c;  // viz: fit
            }
            if (inside) break;
            long whole = first - 1;
            wholes[depth++] = whole;  // viz: flip
            long na = e, nb = c - whole * e, nc = b, ne = a - whole * b;
            a = na;
            b = nb;
            c = nc;
            e = ne;
            lowClosed = !lowClosed;
        }
        long p = first, q = 1;
        for (int i = depth - 1; i >= 0; i--) {
            long np = wholes[i] * p + q;
            q = p;
            p = np;
        }
        return new long[] {p, q};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong();
            int d = in.nextInt();
            long[] r = smallestGear(x, d);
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
