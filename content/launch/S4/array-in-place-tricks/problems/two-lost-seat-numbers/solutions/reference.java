import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] b = new int[n - 2];   // the n - 2 seats on the chart
        for (int i = 0; i < n - 2; i++) b[i] = in.nextInt();
        // XOR every seat 1..n and every seat on the chart: each listed seat cancels itself,
        // so only the 2 lost seats are left, XORed together.
        int x = 0;
        for (int k = 1; k <= n; k++) x ^= k;
        for (int v : b) x ^= v;
        int both = x;   // viz: both
        // The lost seats are different, so both != 0. Its lowest set bit is 1 in one lost seat
        // and 0 in the other: split every seat by that bit and XOR only one group.
        int low = both & -both;   // viz: bit
        int g = 0;
        for (int k = 1; k <= n; k++) {
            if ((k & low) != 0) {
                g ^= k;   // viz: seat
            }
        }
        for (int v : b) {
            if ((v & low) != 0) {
                g ^= v;   // viz: chart
            }
        }
        int p = g, q = both ^ g;
        if (p > q) { int t = p; p = q; q = t; }
        System.out.println(p + " " + q);   // viz: found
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
