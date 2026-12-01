import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        Arrays.sort(p);
        // After sorting, neighbouring posts are p[i - 1] and p[i]. With 1 post there is no gap: 0.
        // A gap can be 10^9 - (-10^9) = 2 * 10^9: that just fits in an int, long keeps it safe.
        long best = 0;
        for (int i = 1; i < n; i++) {
            long gap = p[i] - p[i - 1];  // viz: gap
            if (gap > best) {
                best = gap;  // viz: better
            }
        }
        System.out.println(best);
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
