import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        // The cheapest driver gets the longest route: one list up, the other down.
        Arrays.sort(a);
        Arrays.sort(b);  // viz: sorted
        long total = 0;  // up to 10^5 * 10^12 = 10^17: 64-bit
        for (int i = 0; i < n; i++) {
            long cost = a[i] * b[n - 1 - i];  // b read from the back: longest first
            total += cost;  // viz: pair
        }
        System.out.println(total);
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
