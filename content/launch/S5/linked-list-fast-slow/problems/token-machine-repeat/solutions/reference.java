import java.io.*;
import java.util.*;

public class Main {
    // x < m <= 10^9, so x * x is up to about 10^18: it needs 64 bits (long).
    static long nextToken(long x, long c, long m) {
        return (x * x + c) % m;
    }

    // Floyd on the sequence x0, f(x0), f(f(x0)), ... with f(x) = (x * x + c) mod m.
    static long[] repeatInfo(long x0, long c, long m) {
        long slow = nextToken(x0, c, m);
        long fast = nextToken(nextToken(x0, c, m), c, m);  // viz: move
        while (slow != fast) {
            slow = nextToken(slow, c, m);
            fast = nextToken(nextToken(fast, c, m), c, m);  // viz: move
        }
        // mu: the number of tokens before the loop. Restart slow at x0, move both one press at a time.
        long mu = 0;
        slow = x0;
        while (slow != fast) {
            slow = nextToken(slow, c, m);
            fast = nextToken(fast, c, m);
            mu++;  // viz: walk
        }
        // lam: walk once round the loop from its first token.
        long lam = 1;
        long cur = nextToken(slow, c, m);
        while (cur != slow) {
            cur = nextToken(cur, c, m);
            lam++;  // viz: lap
        }
        // The first press that shows an old token is press mu + lam.
        return new long[] {mu + lam, lam};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long m = in.nextLong(), c = in.nextLong(), x0 = in.nextLong();
            long[] r = repeatInfo(x0, c, m);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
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
