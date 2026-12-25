import java.io.*;
import java.util.*;

public class Main {
    static long cheapestOrder(long n, long s, long k, long c, long m, long f) {
        long[] tries = {0, Math.min(1L, m), Math.min(m, n / k), Math.min(m, (n + k - 1) / k)};
        long best = n * s;
        for (int i = 0; i < 4; i++) {
            long x = tries[i];
            long cost = x * c + Math.max(0L, n - x * k) * s;
            if (x > 0) cost += f;
            best = Math.min(best, cost);  // viz: check
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), s = in.nextLong(), k = in.nextLong();
        long c = in.nextLong(), m = in.nextLong(), f = in.nextLong();
        System.out.println(cheapestOrder(n, s, k, c, m, f));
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
