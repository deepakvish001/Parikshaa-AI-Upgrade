import java.io.*;
import java.util.*;

public class Main {
    // sum of floor((a * i + b) / m) over 0 <= i < n
    static long floorSum(long n, long m, long a, long b) {
        long total = 0;
        while (n > 0) {
            total += (n - 1) * n / 2 * (a / m);
            a %= m;
            total += n * (b / m);
            b %= m;
            long last = a * n + b;
            if (last < m) break;
            n = last / m;
            b = last % m;
            long swap = m;
            m = a;
            a = swap;
        }
        return total;
    }

    // Return how many i in 1..n have (a * i) % m < (b * i) % m.
    static long countBehind(long n, long m, long a, long b) {
        long gap = (a - b + m) % m;
        long behind = floorSum(n + 1, m, a, 0) - floorSum(n + 1, m, b, 0) - floorSum(n + 1, m, gap, 0);
        if (a < b) behind += n * (n + 1) / 2;
        return behind;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), m = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            out.append(countBehind(n, m, a, b)).append('\n');  // viz: dial
        }
        System.out.print(out);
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
