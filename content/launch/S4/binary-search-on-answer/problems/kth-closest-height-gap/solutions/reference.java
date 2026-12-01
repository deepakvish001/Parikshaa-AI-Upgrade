import java.io.*;
import java.util.*;

public class Main {
    // Two pointers on the sorted heights: for each j, i is the first pole with h[j] - h[i] <= x,
    // so the poles i..j-1 each make a pair with j whose gap is at most x. Stop once k pairs are found.
    static long pairsWithin(long[] h, long x, long k) {
        long total = 0;
        int i = 0;
        for (int j = 0; j < h.length; j++) {
            while (h[j] - h[i] > x) i++;
            total += j - i;
            if (total >= k) break;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        Arrays.sort(h);
        // First true: the smallest gap x with at least k pairs whose gap is <= x.
        long lo = 0, hi = h[n - 1] - h[0];
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = pairsWithin(h, mid, k);
            if (cnt >= k) {
                ans = mid;   // viz: enough
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: too-few
            }
        }
        System.out.println(ans);   // viz: answer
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
