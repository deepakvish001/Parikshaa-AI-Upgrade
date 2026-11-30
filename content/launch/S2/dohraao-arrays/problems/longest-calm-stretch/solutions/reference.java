import java.io.*;
import java.util.*;

public class Main {
    // cur = length of the calm stretch that ends at box i; best is checked at every step,
    // so the last stretch needs no extra check after the loop. The gap is computed in 64-bit.
    static int longestCalm(long[] a, long d) {
        int best = 1;
        int cur = 1;
        for (int i = 1; i < a.length; i++) {
            long gap = Math.abs(a[i] - a[i - 1]);
            if (gap <= d) {
                cur++;
            } else {
                cur = 1;
            }
            best = Math.max(best, cur);  // viz: step
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(longestCalm(a, d));
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
