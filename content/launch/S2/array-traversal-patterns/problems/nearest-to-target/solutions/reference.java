import java.io.*;
import java.util.*;

public class Main {
    // Start from box 0. A value wins if its gap to t is smaller, or the gap is equal and the value is smaller.
    // A gap can reach 4000000000, so it is a long.
    static long nearestToTarget(long[] a, long t) {
        int n = a.length;
        long best = a[0];
        long bestGap = a[0] - t;
        if (bestGap < 0) bestGap = -bestGap;
        for (int i = 1; i < n; i++) {
            long gap = a[i] - t;
            if (gap < 0) gap = -gap;
            if (gap < bestGap || (gap == bestGap && a[i] < best)) {  // viz: look
                best = a[i];
                bestGap = gap;  // viz: closer
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(nearestToTarget(a, t));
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
