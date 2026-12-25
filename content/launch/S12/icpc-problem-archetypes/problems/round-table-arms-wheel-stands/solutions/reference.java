import java.io.*;
import java.util.*;

public class Main {
    // a has n values around a ring. Return the smallest number of minutes.
    static long minMinutes(int n, int k, long[] a) {
        if (n == 1) return a[0];
        long busy = Math.min(k, n / 2);
        long best = 0, total = 0;
        for (int i = 0; i < n; i++) {
            long pairSum = a[i] + a[(i + 1) % n];  // viz: pair
            best = Math.max(best, pairSum);
            total += a[i];
        }
        return Math.max(best, (total + busy - 1) / busy);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(minMinutes(n, k, a));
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
