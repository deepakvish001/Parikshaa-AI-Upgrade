import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // The window is a[left..right]; prod is the product of its cards (1 for an empty window).
        // prod stays below K before each multiply, so it stays below K * 1000 = 10^9.
        int left = 0;
        long prod = 1;
        long count = 0;  // up to n(n+1)/2 = 5 * 10^9: 64-bit
        for (int right = 0; right < n; right++) {
            prod *= a[right];
            // Shrink while the product is too big; left <= right stops an empty window (K = 1).
            while (left <= right && prod >= K) {
                prod /= a[left];
                left++;  // viz: shrink
            }
            // Every block that ends at right and starts at left..right has a product below K.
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
