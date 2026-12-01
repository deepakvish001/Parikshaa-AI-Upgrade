import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] v = new long[n + 1];
        for (int i = 1; i <= n; i++) v[i] = in.nextLong();
        // cur = best total of a block ending on the current over, s = its first over.
        // Totals reach 2 * 10^14, so long. The best starts at over 1 alone, not at 0.
        long cur = v[1];
        int s = 1;
        long best = v[1];
        int bl = 1, br = 1;  // viz: first
        for (int i = 2; i <= n; i++) {
            if (cur < 0) {
                // The block so far only drags us down: start fresh at over i, and move s too.
                cur = v[i]; s = i;  // viz: fresh
            } else {
                // cur >= 0: carrying on never hurts, and on a 0 it keeps the earlier start.
                cur += v[i];  // viz: extend
            }
            if (cur > best) {  // strictly larger: on a tie the earlier block stays
                best = cur; bl = s; br = i;  // viz: better
            }
        }
        System.out.println(best + " " + bl + " " + br);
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
