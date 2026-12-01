import java.io.*;
import java.util.*;

public class Main {
    // Count the stretches l..r with max - min <= d. For each r the good left ends are left..r, so we
    // add r - left + 1. Two int[] deques of indices: hi (values falling) and lo (values rising).
    static long countSteady(int[] v, int d) {
        int n = v.length;
        int[] hi = new int[n], lo = new int[n];
        int hh = 0, ht = 0, lh = 0, lt = 0;  // heads and tails
        int left = 0;
        long total = 0;  // up to n(n+1)/2, about 5 * 10^9: needs 64 bits
        for (int r = 0; r < n; r++) {
            while (ht > hh && v[hi[ht - 1]] <= v[r]) ht--;
            hi[ht++] = r;
            while (lt > lh && v[lo[lt - 1]] >= v[r]) lt--;
            lo[lt++] = r;
            while (v[hi[hh]] - v[lo[lh]] > d) {
                left++;  // the stretch left..r is too shaky: drop the oldest reading
                if (hi[hh] < left) hh++;
                if (lo[lh] < left) lh++;
            }
            total += r - left + 1;  // viz: count
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(countSteady(v, d));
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
