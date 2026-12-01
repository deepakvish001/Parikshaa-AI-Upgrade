import java.io.*;
import java.util.*;

public class Main {
    // Bug: Euclid on the signed values. Java's % keeps the sign of the left side, so the gcd can come
    // out negative, and dividing by it flips the direction: (-x, -y) gets the same key as (x, y), and
    // (0, -5) becomes (0, 1). Stalls on opposite rays are merged.
    static long gcdSigned(long a, long b) {
        return b == 0 ? a : gcdSigned(b, a % b);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Long, Integer> cnt = new HashMap<>();
        int best = 0;
        for (int i = 0; i < n; i++) {
            long x = in.nextLong(), y = in.nextLong();
            long g = gcdSigned(x, y);
            long dx = x / g, dy = y / g;
            long key = (dx + 1000000000L) * 2000000001L + (dy + 1000000000L);
            int now = cnt.merge(key, 1, Integer::sum);
            best = Math.max(best, now);
        }
        System.out.println(best);
    }
}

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
