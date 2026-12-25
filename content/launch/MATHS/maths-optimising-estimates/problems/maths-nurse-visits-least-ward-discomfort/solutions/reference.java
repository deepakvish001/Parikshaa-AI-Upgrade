import java.io.*;
import java.util.*;

public class Main {
    static long leastDiscomfort(long B, long[] a, long[] d) {
        int n = a.length;
        long low = 1, high = 1;
        for (int i = 0; i < n; i++) high = Math.max(high, a[i] * (2 * d[i] - 1) + 1);
        while (low < high) {
            long g = (low + high) / 2;
            long used = 0;
            for (int i = 0; i < n; i++) {
                long keep = (g + a[i] - 1) / a[i] / 2;
                if (keep < d[i]) used += d[i] - keep;
            }
            if (used <= B) {  // viz: try
                high = g;
            } else {
                low = g + 1;
            }
        }
        long used = 0, total = 0;
        for (int i = 0; i < n; i++) {
            long keep = Math.min(d[i], (low + a[i] - 1) / a[i] / 2);
            used += d[i] - keep;
            total += a[i] * keep * keep;
        }
        return total - (B - used) * (low - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long B = in.nextLong();
        long[] a = new long[n];
        long[] d = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(leastDiscomfort(B, a, d));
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
