import java.io.*;
import java.util.*;

public class Main {
    // smallest k >= 1 with a^k = b (mod m), or -1
    static long firstExponent(long a, long b, long m) {
        long n = (long) Math.sqrt((double) m) + 1;
        HashMap<Long, Long> table = new HashMap<>((int) (3 * n));
        long x = b, step = 1;
        for (long j = 0; j < n; j++) {
            table.put(x, j);
            x = x * a % m;
            step = step * a % m;
        }
        x = 1;
        for (long i = 1; i <= n; i++) {
            x = x * step % m;
            Long j = table.get(x);
            if (j != null) return i * n - j;
        }
        return -1;
    }

    // Return {count of balls in low..high showing b, first such ball or -1}.
    static long[] ballWindow(long a, long b, long m, long low, long high) {
        long k = b == 1 ? 0 : firstExponent(a, b, m);
        if (k < 0) return new long[] {0, -1};
        long period = firstExponent(a, 1, m);
        if (k < low) k += (low - k + period - 1) / period * period;
        if (k > high) return new long[] {0, -1};
        return new long[] {(high - k) / period + 1, k};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            long m = in.nextLong();
            long low = in.nextLong();
            long high = in.nextLong();
            long[] res = ballWindow(a, b, m, low, high);
            System.out.println(res[0] + " " + res[1]);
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
