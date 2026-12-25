import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest winning number of strikes for n, or 0.
    static long smallestStrike(long k, long m, long n) {
        boolean two = 2 * m <= k;
        long period = two ? k + m + 1 : m;
        long r = n % period;  // viz: day
        if (r == 0 || (two && r == m)) return 0;
        long best = 0;
        for (int i = 0; i < (two ? 2 : 1); i++) {
            long t = i == 0 ? 0 : m;
            long s = ((r - t) % period + period) % period;
            if (s >= 1 && s <= k && s != m && s <= n && (best == 0 || s < best)) best = s;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long k = in.nextLong();
        long m = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) out.append(smallestStrike(k, m, in.nextLong())).append('\n');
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
