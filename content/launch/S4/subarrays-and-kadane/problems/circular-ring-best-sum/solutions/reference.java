import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        // hi = best block that ends at shop i, lo = worst block that ends at shop i
        // bestHi = best straight block so far, bestLo = worst straight block so far
        long total = v[0];
        long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
        for (int i = 1; i < n; i++) {
            hi = Math.max(v[i], hi + v[i]);   // start fresh at shop i, or extend
            lo = Math.min(v[i], lo + v[i]);
            bestHi = Math.max(bestHi, hi);
            bestLo = Math.min(bestLo, lo);
            total += v[i];   // viz: shop
        }
        long ans;
        if (bestHi < 0) {
            ans = bestHi;   // every shop loses: total - bestLo would be the empty block
        } else {
            ans = Math.max(bestHi, total - bestLo);   // a wrapped block = the ring minus the worst straight block
        }
        System.out.println(ans);   // viz: pick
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
