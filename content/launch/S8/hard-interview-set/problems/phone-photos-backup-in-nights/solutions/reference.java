import java.io.*;
import java.util.*;

public class Main {
    static long longestNight(long[] s, int k) {
        long lo = 0, hi = 0, big = 0;
        for (long x : s) {
            big = Math.max(big, x);
            hi += x;
        }
        lo = 2 * big;
        hi += big;
        while (lo < hi) {
            long mid = (lo + hi) / 2, total = 0, top = 0;  // viz: mid
            int used = 1;
            for (long x : s) {
                if (total + x + Math.max(top, x) > mid) {
                    used++;
                    total = 0;
                    top = 0;
                }
                total += x;
                top = Math.max(top, x);
            }
            if (used <= k) hi = mid; else lo = mid + 1;  // viz: try
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] s = new long[n];
        for (int i = 0; i < n; i++) s[i] = in.nextLong();
        System.out.println(longestNight(s, k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
