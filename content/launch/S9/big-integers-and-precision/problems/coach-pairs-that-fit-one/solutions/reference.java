import java.io.*;
import java.util.*;

public class Main {
    // compares a*b with c*d, all four not negative
    static int compareProducts(long a, long b, long c, long d) {
        long high1 = Math.multiplyHigh(a, b), high2 = Math.multiplyHigh(c, d);
        if (high1 != high2) return Long.compare(high1, high2);
        return Long.compareUnsigned(a * b, c * d);
    }

    // Return the number of pairs whose fractions a[i]/b[i] add up to at most 1.
    static long countPairs(long[] a, long[] b) {
        int n = a.length;
        long[][] coach = new long[n][];
        for (int i = 0; i < n; i++) coach[i] = new long[] {a[i], b[i]};
        java.util.Arrays.sort(coach, (x, y) -> compareProducts(x[0], y[1], y[0], x[1]));  // viz: order
        int low = 0, high = n - 1;
        long total = 0;
        while (low < high) {
            long p = coach[low][0], q = coach[low][1];
            long r = coach[high][0], s = coach[high][1];
            if (compareProducts(p, s, s - r, q) <= 0) {
                total += high - low;  // viz: fits
                low++;
            } else {
                high--;  // viz: full
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long[] b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        System.out.println(countPairs(a, b));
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
