import java.io.*;
import java.util.*;

public class Main {
    // Wrong: tries k = 0 and k = n too. Those give one brother no shop at all,
    // and when the whole lane adds up to about 0 they win with a gap of |total|.
    static long[] bestSplit(long[] a) {
        int n = a.length;
        long total = 0;
        for (long x : a) total += x;
        long left = 0;
        long bestK = 0;
        long bestDiff = Math.abs(total);
        for (int k = 1; k <= n; k++) {
            left += a[k - 1];
            long gap = Math.abs(left - (total - left));
            if (gap < bestDiff) {
                bestK = k;
                bestDiff = gap;
            }
        }
        return new long[] {bestK, bestDiff};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] r = bestSplit(a);
        System.out.println(r[0] + " " + r[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
