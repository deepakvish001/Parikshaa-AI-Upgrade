import java.io.*;
import java.util.*;

public class Main {
    // Two answers in a small array: {bestK, bestDiff}.
    static long[] bestSplit(long[] a) {
        int n = a.length;
        long total = 0;
        for (long x : a) total += x;
        long left = 0;
        long bestK = 1;
        long bestDiff = 0;
        for (int k = 1; k < n; k++) {
            left += a[k - 1];  // Raghav's shops are a[0..k-1]
            long right = total - left;
            long gap = Math.abs(left - right);  // viz: try
            if (k == 1 || gap < bestDiff) {  // strict <: on a tie the smaller k stays
                bestK = k;
                bestDiff = gap;  // viz: better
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
