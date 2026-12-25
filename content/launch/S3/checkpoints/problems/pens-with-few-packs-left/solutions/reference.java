import java.io.*;
import java.util.*;

public class Main {
    static long cheapestPens(long n, long a, long m, long b, long s) {
        long best = n * a;
        for (long packs : new long[] {n / m, (n + m - 1) / m}) {
            packs = Math.min(packs, s);
            long cost = packs * b + Math.max(0L, n - packs * m) * a;  // viz: try
            best = Math.min(best, cost);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), a = in.nextLong(), m = in.nextLong(), b = in.nextLong(), s = in.nextLong();
            out.append(cheapestPens(n, a, m, b, s)).append('\n');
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
