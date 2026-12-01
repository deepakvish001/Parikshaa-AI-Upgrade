import java.io.*;
import java.util.*;

public class Main {
    // The shortest run l..r with max(h[l..r]) - min(h[l..r]) >= d, or -1.
    // Two pointers with two int[] deques (head and tail): hi keeps indices with falling heights
    // (front = highest), lo keeps indices with rising heights (front = lowest).
    static int shortestSteep(long[] h, long d) {
        int n = h.length;
        int[] hi = new int[n], lo = new int[n];
        int hh = 0, ht = 0, lh = 0, lt = 0;
        int best = -1, l = 0;
        for (int r = 0; r < n; r++) {
            while (ht > hh && h[hi[ht - 1]] <= h[r]) ht--;
            hi[ht++] = r;
            while (lt > lh && h[lo[lt - 1]] >= h[r]) lt--;
            lo[lt++] = r;
            while (l <= r && h[hi[hh]] - h[lo[lh]] >= d) {
                if (best == -1 || r - l + 1 < best) {
                    best = r - l + 1;  // viz: record
                }
                if (hi[hh] == l) hh++;
                if (lo[lh] == l) lh++;
                l++;  // viz: shrink
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(shortestSteep(h, d));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
