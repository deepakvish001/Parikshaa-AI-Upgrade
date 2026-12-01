import java.io.*;
import java.util.*;

public class Main {
    // Greedy check on sorted positions: start a string at the first dark house and stretch it
    // as far as it goes; the next house past its end starts the next string.
    static int stringsNeeded(long[] xs, long length) {
        int count = 1;
        long start = xs[0];
        for (long v : xs) {
            if (v > start + length) {
                count++;
                start = v;
            }
        }
        return count;
    }

    // Binary search on the length: a longer string never needs more strings.
    static long shortestString(long[] pos, int k) {
        long[] xs = pos.clone();
        Arrays.sort(xs);
        long lo = 0, hi = xs[xs.length - 1] - xs[0];
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            int need = stringsNeeded(xs, mid);
            if (need <= k) {
                hi = mid;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] pos = new long[n];
            for (int i = 0; i < n; i++) pos[i] = in.nextLong();
            out.append(shortestString(pos, k)).append('\n');
        }
        System.out.print(out);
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
