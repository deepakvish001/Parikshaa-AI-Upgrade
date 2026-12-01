import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        Arrays.sort(x);  // viz: sorted
        // The smallest best point is the lower middle house, index (n - 1) / 2.
        long p = x[(n - 1) / 2];  // viz: median
        // Up to 2 * 10^5 walks of up to 2 * 10^9 each: 4 * 10^14, so long.
        long total = 0;
        for (long v : x) {
            total += Math.abs(v - p);  // viz: walk
        }
        System.out.println(total + " " + p);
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
