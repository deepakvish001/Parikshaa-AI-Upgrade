import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        // Split every score into core * 2^a * 3^b, where the core has no factor 2 or 3.
        // A booster only changes a and b, never the core.
        int[] two = new int[n], three = new int[n];
        long core = 0;
        for (int i = 0; i < n; i++) {
            long v = x[i];
            int a = 0, b = 0;
            while (v % 2 == 0) { v /= 2; a++; }
            while (v % 3 == 0) { v /= 3; b++; }
            two[i] = a;
            three[i] = b;  // viz: strip
            if (i == 0) {
                core = v;
            } else if (v != core) {
                System.out.println(-1);
                return;
            }
        }
        // The cheapest common score raises every a to the largest a and every b to the largest b.
        int big2 = 0, big3 = 0;
        for (int i = 0; i < n; i++) {
            big2 = Math.max(big2, two[i]);
            big3 = Math.max(big3, three[i]);
        }
        long runs = 0;
        for (int i = 0; i < n; i++) {
            runs += (big2 - two[i]) + (big3 - three[i]);  // viz: runs
        }
        System.out.println(runs);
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
