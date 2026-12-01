import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n];
        long total = 0;  // up to 2 * 10^14 in size, so long
        for (int i = 0; i < n; i++) {
            p[i] = in.nextLong();
            total += p[i];
        }
        // The m = n - k cards Meena does NOT take always form 1 block in the middle of the row.
        // Taking the best k cards = leaving the block of m cards with the smallest sum.
        int m = n - k;
        long win = 0;
        for (int i = 0; i < m; i++) win += p[i];
        long low = win;  // viz: first
        // The block that ends at card i (0-based) is i - m + 1 .. i. With m = 0 every block is empty and sums to 0.
        for (int i = m; i < n; i++) {
            win += p[i] - p[i - m];  // viz: slide
            if (win < low) {
                low = win;  // viz: better
            }
        }
        System.out.println(total - low);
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
