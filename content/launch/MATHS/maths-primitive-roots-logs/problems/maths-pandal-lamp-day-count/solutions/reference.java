import java.io.*;
import java.util.*;

public class Main {
    // smallest x >= 1 with a^x = b (mod m), for a coprime to m, or -1
    static long firstLog(long a, long b, long m) {
        long s = 1;
        while (s * s <= m) s++;
        java.util.HashMap<Long, Long> table = new java.util.HashMap<>((int) s * 2);
        long value = b % m;
        for (long j = 0; j < s; j++) {
            table.put(value, j);
            value = value * a % m;
        }
        long step = 1;
        for (long j = 0; j < s; j++) step = step * a % m;
        long cur = 1 % m;
        for (long i = 1; i <= s; i++) {
            cur = cur * step % m;
            Long j = table.get(cur);
            if (j != null) return i * s - j;
        }
        return -1;
    }

    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    static long countNights(long a, long b, long m, long L, long R) {
        long total = 0, x = 1 % m;
        for (long n = 0; n <= Math.min(R, 31L); n++) {
            if (n >= L && x == b) total++;  // viz: early
            x = x * a % m;
        }
        long lo = Math.max(L, 32L);
        if (lo > R) return total;
        long m2 = m, g = gcdOf(m2, a);
        while (g > 1) {
            m2 /= g;
            g = gcdOf(m2, a);
        }
        if (b % (m / m2) != 0) return total;
        long start = 0, period = 1;
        if (m2 > 1) {
            period = firstLog(a % m2, 1, m2);
            long target = b % m2;
            start = target == 1 ? 0 : firstLog(a % m2, target, m2);
        }
        if (start < 0) return total;
        long first = lo + Math.floorMod(start - lo, period);
        if (first <= R) total += (R - first) / period + 1;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), m = in.nextLong(), L = in.nextLong(), R = in.nextLong();
            System.out.println(countNights(a, b, m, L, R));
        }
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
