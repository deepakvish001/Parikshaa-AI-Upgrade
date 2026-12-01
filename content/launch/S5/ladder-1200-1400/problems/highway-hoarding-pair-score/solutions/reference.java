import java.io.*;
import java.util.*;

public class Main {
    static boolean found;

    // Score of i < j is (h[i] - x[i]) + (h[j] + x[j]), allowed when x[j] - x[i] <= k. Scores can
    // reach about 3 * 10^9, so everything is long. Sets found = false when no pair is allowed.
    static long bestPair(long[] x, long[] h, long k) {
        int n = x.length;
        // The deque as an array with head and tail: indexes i with x[i] >= x[j] - k, and
        // h[i] - x[i] strictly falling from the head to the tail.
        int[] dq = new int[n];
        int head = 0, tail = 0;
        found = false;
        long best = 0;
        for (int j = 0; j < n; j++) {
            while (head < tail && x[dq[head]] < x[j] - k) {
                head++;  // viz: drop
            }
            if (head < tail) {
                int i = dq[head];
                long score = h[i] - x[i] + h[j] + x[j];
                if (!found || score > best) {
                    found = true;
                    best = score;  // viz: score
                }
            }
            // j becomes a partner for later hoardings; it hides every earlier one that is no better.
            while (head < tail && h[dq[tail - 1]] - x[dq[tail - 1]] <= h[j] - x[j]) tail--;
            dq[tail++] = j;  // viz: push
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] x = new long[n], h = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        long best = bestPair(x, h, k);
        System.out.println(found ? String.valueOf(best) : "NO PAIR");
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
