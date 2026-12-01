import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // first[p] = the first index i where the running total pre (days 0..i) equals p.
        // The empty start, before day 0, has total 0 at index -1. Totals reach 2 * 10^14: long.
        HashMap<Long, Integer> first = new HashMap<>(2 * n + 1);
        first.put(0L, -1);
        long pre = 0;
        int best = 0;
        for (int i = 0; i < n; i++) {
            pre += a[i];
            Integer at = first.get(pre);
            if (at != null) {
                // Days first[pre] + 1 .. i add up to pre - pre = 0.
                int length = i - at;  // viz: seen
                if (length > best) {
                    best = length;  // viz: better
                }
            } else {
                // Only the first index is stored: a later equal total never replaces it.
                first.put(pre, i);  // viz: new
            }
        }
        System.out.println(best);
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
