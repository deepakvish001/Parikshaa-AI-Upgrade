import java.io.*;
import java.util.*;

public class Main {
    static int[] prefix;

    static long floorSum(long n, long m, long a, long b) {
        long total = 0;
        while (true) {
            if (a >= m) {
                total += (n - 1) * n / 2 * (a / m);
                a %= m;
            }
            if (b >= m) {
                total += n * (b / m);
                b %= m;
            }
            long top = a * n + b;
            if (top < m) return total;
            n = top / m;
            b = top % m;
            long s = m;
            m = a;
            a = s;
        }
    }

    static void mertens() {
        final int L = 1000000;
        int[] mu = new int[L + 1];
        mu[1] = 1;
        for (int d = 1; d <= L; d++)
            for (int x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
        prefix = new int[L + 1];
        for (int x = 1; x <= L; x++) prefix[x] = prefix[x - 1] + mu[x];
    }

    static long countRatios(int n, long a, long b, long c, long d) {
        if (prefix == null) mertens();
        long total = 0;
        for (int g = 1; g <= n;) {
            int m = n / g;
            int last = n / m;
            long upper = floorSum(m, d, c, c);      // viz: upper
            long lower = floorSum(m, b, a, a - 1);  // viz: lower
            total += (long) (prefix[last] - prefix[g - 1]) * (upper - lower);
            g = last + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt();
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong(), d = in.nextLong();
            System.out.println(countRatios(n, a, b, c, d));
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
