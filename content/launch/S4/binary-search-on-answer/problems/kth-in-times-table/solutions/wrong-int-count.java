import java.io.*;
import java.util.*;

// Mistake: keeps the count of cells in an int. The count can reach about 10^14, so it wraps
// around, often to a negative number, and the search goes the wrong way.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong(), k = in.nextLong();
        long r = Math.min(n, m), c = Math.max(n, m);
        long lo = 1, hi = n * m, ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int total = 0;
            for (long i = 1; i <= r; i++) {
                long t = mid / i;
                if (t == 0) break;
                total += (int) Math.min(t, c);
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
