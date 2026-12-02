import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        // Shift into 0..2 * 10^9, base W = 2 * 10^9 + 1. Every part is a long, so the product is 64-bit.
        final long OFF = 1000000000L;
        final long W = 2000000001L;
        HashSet<Long> seen = new HashSet<>(2 * n + 1);
        for (int i = 0; i < n; i++) {
            long x = in.nextLong(), y = in.nextLong();
            long key = (x + OFF) * W + (y + OFF);
            seen.add(key);  // viz: store
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long x = in.nextLong(), y = in.nextLong();
            long key = (x + OFF) * W + (y + OFF);
            String ans = seen.contains(key) ? "YES" : "NO";
            out.append(ans).append('\n');  // viz: ask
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
