import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];   // pole heights in road order, poles 1..n at indexes 0..n-1
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // pm[i] = the tallest of poles 1..i+1. It never goes down, so "pm[i] >= h" is a first-true test.
        int[] pm = new int[n];
        int best = 0;
        for (int i = 0; i < n; i++) {
            best = Math.max(best, a[i]);
            pm[i] = best;   // viz: build
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int h = in.nextInt();
            // first true: the first index whose prefix maximum is >= h; ans stays -1 if there is none
            int lo = 0, hi = n - 1, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (pm[mid] >= h) {
                    ans = mid + 1;   // pole numbers are 1-based
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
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
