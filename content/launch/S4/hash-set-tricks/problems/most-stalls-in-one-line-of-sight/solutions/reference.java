import java.io.*;
import java.util.*;

public class Main {
    static long gcdAbs(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        final long OFF = 1000000000L, W = 2000000001L;   // dx + OFF and dy + OFF lie in 0..2 * 10^9
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);   // packed direction -> stalls on that ray so far
        int best = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong(), y = in.nextLong();
            long g = gcdAbs(x, y);   // never 0 because (x, y) is not the tower
            long dx = x / g, dy = y / g;   // the smallest step along the ray; the signs stay as they are
            long key = (dx + OFF) * W + (dy + OFF);   // below 4.1 * 10^18, fits in long
            int now = cnt.merge(key, 1, Integer::sum);
            best = Math.max(best, now);   // viz: stall
        }
        System.out.println(best);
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
