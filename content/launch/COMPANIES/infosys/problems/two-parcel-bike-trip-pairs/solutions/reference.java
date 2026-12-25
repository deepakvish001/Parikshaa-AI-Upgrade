import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs with sum at most cap and difference at least gap.
    static long loadPairs(long[] w, long cap, long gap) {
        long[] a = w.clone();
        Arrays.sort(a);
        int n = a.length, lo = 0, hi = n;
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            while (lo < n && a[lo] < a[i] + gap) lo++;
            while (hi > 0 && a[hi - 1] > cap - a[i]) hi--;
            int start = Math.max(lo, i + 1);
            pairs += Math.max(0, hi - start);  // viz: add
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong();
        long gap = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(loadPairs(w, cap, gap));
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
