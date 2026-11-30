import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long treeCost(long a, long b, int c, long n) {
        // Base case: a task of size 0 costs nothing and splits no further.
        if (n == 0) return 0;  // viz: base
        // Work at this level: n^c modulo MOD. Reduce n first: (n % MOD)^2 < 1.0e18 fits in long.
        long r = n % MOD;
        long here = 1;
        for (int i = 0; i < c; i++) here = here * r % MOD;
        // Leap of faith: all a children have the same size n / b, so one call gives the cost of each.
        long rest = treeCost(a, b, c, n / b);
        long total = (here + a * rest) % MOD;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            int c = in.nextInt();
            long n = in.nextLong();
            out.append(treeCost(a, b, c, n)).append('\n');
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
