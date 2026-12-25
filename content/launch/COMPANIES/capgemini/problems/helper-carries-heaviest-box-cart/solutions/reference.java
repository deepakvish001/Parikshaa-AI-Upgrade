import java.io.*;
import java.util.*;

public class Main {
    // w holds the weights in line order, k is the most trips allowed,
    // h is the heaviest box the helper can carry.
    static long minCartLimit(long[] w, int k, long h) {
        long low = 0, high = 0;
        for (long x : w) {
            high += x;
            if (x > h) low = Math.max(low, x);  // too heavy for the helper: it rides
        }
        while (low < high) {
            long mid = (low + high) / 2;
            int trips = 1;
            long total = 0, top = 0;
            for (long x : w) {
                total += x;
                if (x <= h && x > top) top = x;
                if (total - top > mid) {
                    trips++;
                    total = x;
                    top = x <= h ? x : 0;
                }
            }
            if (trips <= k) high = mid;  // viz: fits
            else low = mid + 1;  // viz: small
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long h = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(minCartLimit(w, k, h));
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
