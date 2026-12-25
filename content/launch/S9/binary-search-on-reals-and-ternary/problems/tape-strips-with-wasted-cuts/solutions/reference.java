import java.io.*;
import java.util.*;

public class Main {
    // Return the largest length L, or 0.
    static double longestStrip(int[] rolls, long k, int w) {
        double low = 0, high = 0;
        for (int a : rolls) {
            high = Math.max(high, a);  // viz: roll
        }
        for (int it = 0; it < 100; it++) {
            double mid = (low + high) / 2;
            long strips = 0;
            for (int a : rolls) {
                strips += (long) ((a + (double) w) / (mid + w));
                if (strips >= k) break;
            }
            if (strips >= k) low = mid;
            else high = mid;
        }
        return low;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int w = in.nextInt();
        int[] rolls = new int[n];
        for (int i = 0; i < n; i++) rolls[i] = in.nextInt();
        System.out.println(String.format(java.util.Locale.US, "%.9f", longestStrip(rolls, k, w)));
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
