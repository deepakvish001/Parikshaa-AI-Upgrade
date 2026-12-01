import java.io.*;
import java.util.*;

public class Main {
    // Greedy check: walk the row and keep the run of open flowers next to each other.
    // Every time the run reaches k, tie a garland and start a new run. Stop at m garlands.
    static long garlandsBy(long[] b, long k, long m, long day) {
        long made = 0, run = 0;
        for (long v : b) {
            if (v <= day) {
                run++;
                if (run == k) {
                    made++;
                    run = 0;
                    if (made == m) break;
                }
            } else {
                run = 0;
            }
        }
        return made;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), m = in.nextLong(), k = in.nextLong();
        long[] b = new long[(int) n];
        long lo = Long.MAX_VALUE, hi = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            b[i] = in.nextLong();
            lo = Math.min(lo, b[i]);
            hi = Math.max(hi, b[i]);
        }
        if (m * k > n) {   // not enough plants even when every flower is open; m * k needs 64 bits
            System.out.println(-1);
            return;
        }
        // First true: the smallest day on which m garlands can be made.
        long ans = -1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long made = garlandsBy(b, k, m, mid);
            if (made >= m) {
                ans = mid;   // viz: works
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: fails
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
