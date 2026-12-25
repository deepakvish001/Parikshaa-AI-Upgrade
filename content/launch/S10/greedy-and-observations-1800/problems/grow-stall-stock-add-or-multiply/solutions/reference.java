import java.io.*;
import java.util.*;

public class Main {
    static long cheapestStock(long m, long k, long C, long[] a) {
        long[] left = a.clone();
        long paid = 0, best = Long.MAX_VALUE, orders = 0;
        while (true) {
            long total = paid + orders * C, top = 0;
            for (long x : left) {
                total += (x + k - 1) / k;
                top = Math.max(top, x);
            }
            if (total < best) best = total;  // viz: better
            if (top == 0) return best;
            for (int i = 0; i < left.length; i++) {
                paid += (left[i] % m + k - 1) / k;  // viz: peel
                left[i] /= m;
            }
            orders++;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long k = in.nextLong();
        long C = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(cheapestStock(m, k, C, a));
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
