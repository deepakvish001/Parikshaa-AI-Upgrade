import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        // The window is r[left..right] and total is its sum (up to 10^14: long).
        int left = 0;
        long total = 0;
        long count = 0;  // up to n(n+1)/2 = 5 * 10^9: long
        for (int right = 0; right < n; right++) {
            total += r[right];
            // Too much rain: drop days from the left. An empty window totals 0 <= S.
            while (total > S) {
                total -= r[left];
                left++;  // viz: shrink
            }
            // Every block that ends at right and starts at left..right totals at most S.
            count += right - left + 1;  // viz: add
        }
        System.out.println(count);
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
