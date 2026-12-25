import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the money carried, added over all shifts, modulo 1000000007.
    static long totalCarried(long c, long[] a) {
        int n = a.length;
        ArrayDeque<long[]> groups = new ArrayDeque<>();
        long offset = 0, total = 0;
        for (int i = 0; i < n; i++) {
            groups.addFirst(new long[] {-offset, 1});
            offset += a[i];
            long moved = 0, many = 0;
            while (!groups.isEmpty() && groups.peekLast()[0] + offset > c) {
                long[] g = groups.pollLast();
                moved += (g[0] + offset - c) * g[1];
                many += g[1];
            }
            if (many > 0) groups.addLast(new long[] {c - offset, many});
            many = 0;
            while (!groups.isEmpty() && groups.peekFirst()[0] + offset < 0) {
                long[] g = groups.pollFirst();
                moved -= (g[0] + offset) * g[1];
                many += g[1];
            }
            if (many > 0) groups.addFirst(new long[] {-offset, many});
            total = (total + moved % MOD * (n - i)) % MOD;  // viz: step
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(totalCarried(c, a));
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
