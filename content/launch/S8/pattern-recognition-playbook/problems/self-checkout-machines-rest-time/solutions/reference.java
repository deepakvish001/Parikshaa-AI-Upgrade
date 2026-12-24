import java.io.*;
import java.util.*;

public class Main {
    static boolean enough(long[] t, long B, long c, long r, long T) {
        long books = 0;
        for (long x : t) {
            long block = c * x + r;
            long full = T / block;
            books += full * c + Math.min(c, (T - full * block) / x);
            if (books >= B) return true;
        }
        return false;
    }

    // Return the fewest seconds to scan B books.
    static long fastestCheckout(long[] t, long B, long c, long r) {
        long quick = t[0];
        for (long x : t) quick = Math.min(quick, x);
        long low = 0, high = B * quick + (B - 1) / c * r;
        while (high - low > 1) {
            long mid = (low + high) / 2;
            if (enough(t, B, c, r, mid)) high = mid;  // viz: yes
            else low = mid;  // viz: no
        }
        return high;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long B = in.nextLong(), c = in.nextLong(), r = in.nextLong();
        long[] t = new long[m];
        for (int i = 0; i < m; i++) t[i] = in.nextLong();
        System.out.println(fastestCheckout(t, B, c, r));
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
