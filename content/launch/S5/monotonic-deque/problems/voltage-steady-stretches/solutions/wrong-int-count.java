import java.io.*;
import java.util.*;

public class Main {
    static int countSteady(int[] v, int d) {
        int n = v.length;
        int[] hi = new int[n], lo = new int[n];
        int hh = 0, ht = 0, lh = 0, lt = 0;
        int left = 0;
        int total = 0;  // BUG: n(n+1)/2 can be about 5 * 10^9, more than an int holds
        for (int r = 0; r < n; r++) {
            while (ht > hh && v[hi[ht - 1]] <= v[r]) ht--;
            hi[ht++] = r;
            while (lt > lh && v[lo[lt - 1]] >= v[r]) lt--;
            lo[lt++] = r;
            while (v[hi[hh]] - v[lo[lh]] > d) {
                left++;
                if (hi[hh] < left) hh++;
                if (lo[lh] < left) lh++;
            }
            total += r - left + 1;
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
