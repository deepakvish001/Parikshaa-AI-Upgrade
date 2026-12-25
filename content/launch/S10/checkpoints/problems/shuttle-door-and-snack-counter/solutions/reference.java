import java.io.*;
import java.util.*;

public class Main {
    static long openBefore(long x, long b, long v) {
        return x / b * v + Math.min(x % b, v);
    }

    static long luckyMinute(long a, long u, long b, long v, long k) {
        long g = a, r = b;
        while (r != 0) {
            long t = g % r;
            g = r;
            r = t;
        }
        long stays = b / g, total = 0;
        for (long i = 0; i < stays; i++) total += openBefore(i * a + u, b, v) - openBefore(i * a, b, v);
        long full = (k - 1) / total, left = (k - 1) % total;
        for (long i = 0; i < stays; i++) {
            long first = openBefore(i * a, b, v);
            long here = openBefore(i * a + u, b, v) - first;  // viz: stay
            if (left < here) {
                long index = first + left;
                return full * stays * a + index / v * b + index % v;  // viz: found
            }
            left -= here;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong(), u = in.nextLong(), b = in.nextLong(), v = in.nextLong(), k = in.nextLong();
        System.out.println(luckyMinute(a, u, b, v, k));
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
