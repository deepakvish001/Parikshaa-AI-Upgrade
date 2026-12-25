import java.io.*;
import java.util.*;

public class Main {
    // h[i] is the bundles of row i (0-based). Each trip is {l, r, v} with 1-based l, r. Return k or -1.
    static int fewestTrips(long[] h, int[][] trips) {
        int n = h.length;
        long[] diff = new long[n + 1];
        long cur = 0;
        int k = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];  // viz: row
            while (cur < h[i]) {
                if (k == trips.length) return -1;
                int l = trips[k][0], r = trips[k][1], v = trips[k][2];
                k++;  // viz: take
                if (r > i) {
                    diff[Math.max(l - 1, i)] += v;
                    diff[r] -= v;
                    if (l - 1 <= i) cur += v;
                }
            }
        }
        return k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int[][] trips = new int[q][3];
        for (int[] t : trips) for (int j = 0; j < 3; j++) t[j] = in.nextInt();
        System.out.println(fewestTrips(h, trips));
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
