import java.io.*;
import java.util.*;

public class Main {
    // all x, y >= 1 with p * x + q * y <= m: add (a * i + b) / c over 0 <= i < k
    static long pairs(long m, long p, long q) {
        long k = m / p, found = 0;
        if (k == 0) return 0;
        long a = p, b = m - p * k, c = q;
        while (true) {
            if (a >= c) {
                found += k * (k - 1) / 2 * (a / c);
                a %= c;
            }
            if (b >= c) {
                found += k * (b / c);
                b %= c;
            }
            long last = a * k + b;
            if (last < c) return found;
            k = last / c;
            b = last % c;
            long t = a;
            a = c;
            c = t;
        }
    }

    // Return the number of different ratios x : y with p * x + q * y <= n.
    static long countRatios(long n, long p, long q) {
        int size = (int) Math.min(n, (long) Math.pow(n, 2.0 / 3) + 1);
        int[] mu = new int[size + 1];
        Arrays.fill(mu, 1);
        boolean[] composite = new boolean[size + 1];
        for (int v = 2; v <= size; v++) {
            if (composite[v]) continue;
            for (int j = v; j <= size; j += v) {
                composite[j] = true;
                mu[j] = -mu[j];
            }
            for (long j = (long) v * v; j <= size; j += (long) v * v) mu[(int) j] = 0;
        }
        int[] small = new int[size + 1];
        for (int i = 1; i <= size; i++) small[i] = small[i - 1] + mu[i];
        int far = (int) (n / size);
        long[] big = new long[far + 1];  // big[j] = mu(1) + ... + mu(n / j)
        for (int j = far; j >= 1; j--) {
            long x = n / j;
            int s = (int) Math.sqrt((double) x);
            while ((long) s * s > x) s--;
            while ((long) (s + 1) * (s + 1) <= x) s++;
            long value = 1 + (long) s * small[s];
            for (int v = 1; v <= s; v++) value -= mu[v] * (x / v);
            for (int i = 2; i <= s; i++) {
                value -= (long) j * i <= far ? big[j * i] : small[(int) (x / i)];
            }
            big[j] = value;
        }
        long limit = n / (p + q), total = 0, before = 0;
        for (long left = 1; left <= limit; ) {
            long m = n / left, right = n / m;
            long upto = right <= size ? small[(int) right] : big[(int) m];
            total += (upto - before) * pairs(m, p, q);  // viz: block
            before = upto;
            left = right + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long p = in.nextLong();
        long q = in.nextLong();
        System.out.println(countRatios(n, p, q));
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
