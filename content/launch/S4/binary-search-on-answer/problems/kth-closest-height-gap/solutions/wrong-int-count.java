import java.io.*;
import java.util.*;

// Mistake: keeps the pair count in an int and does not stop at k. With 10^5 poles there are about
// 5 * 10^9 pairs, so for a large gap the count wraps around and the search goes the wrong way.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        Arrays.sort(h);
        long lo = 0, hi = h[n - 1] - h[0], ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int total = 0;
            int i = 0;
            for (int j = 0; j < n; j++) {
                while (h[j] - h[i] > mid) i++;
                total += j - i;
            }
            if (total >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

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
