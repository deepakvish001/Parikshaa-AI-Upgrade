import java.io.*;
import java.util.*;

public class Main {
    // Stone i is at (x[i], y[i]). Return the number of fair bunds.
    static long countBunds(long m, long[] x, long[] y) {
        int n = x.length;
        long[] pre = new long[n];
        for (int turn = 0; turn < 2; turn++) {
            for (int k = 1; k < n; k++) {
                pre[k] = pre[k - 1] + (x[k - 1] - x[0]) * (y[k] - y[0]) - (y[k - 1] - y[0]) * (x[k] - x[0]);
            }
            if (pre[n - 1] >= 0) break;
            for (int a = 0, b = n - 1; a < b; a++, b--) {
                long t = x[a];
                x[a] = x[b];
                x[b] = t;
                t = y[a];
                y[a] = y[b];
                y[b] = t;
            }
        }
        long whole = pre[n - 1];
        long good = 0;
        int low = 0, high = 0;
        for (int i = 0; i < n; i++) {
            long ax = x[i] - x[0], ay = y[i] - y[0];
            low = Math.max(low, i + 1);
            while (low < n && pre[low] - pre[i] + (x[low] - x[0]) * ay - (y[low] - y[0]) * ax < m) low++;
            high = Math.max(high, i + 1);
            while (high < n && pre[high] - pre[i] + (x[high] - x[0]) * ay - (y[high] - y[0]) * ax <= whole - m) high++;
            good += Math.max(0, high - low);  // viz: range
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(countBunds(m, x, y));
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
