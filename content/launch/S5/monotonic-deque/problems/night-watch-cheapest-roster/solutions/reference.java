import java.io.*;
import java.util.*;

public class Main {
    // Nights are 1..n. Night 0 and night n + 1 are pretend guards that cost nothing.
    // best[i] = the cheapest roster for nights 1..i that has a guard on night i and no k nights in a row
    // without a guard: best[i] = cost[i] + min(best[i - k .. i - 1]).
    // The deque is an int array with head and tail: nights whose best rises from front to back.
    static long cheapestRoster(long[] c, int k) {
        int n = c.length;
        long[] cost = new long[n + 2];
        long[] best = new long[n + 2];
        for (int i = 1; i <= n; i++) cost[i] = c[i - 1];
        int[] dq = new int[n + 2];
        int head = 0, tail = 0;
        dq[tail++] = 0;
        for (int i = 1; i <= n + 1; i++) {
            if (dq[head] < i - k) {
                head++;  // viz: drop
            }
            best[i] = cost[i] + best[dq[head]];  // viz: pick
            while (tail > head && best[dq[tail - 1]] >= best[i]) tail--;
            dq[tail++] = i;
        }
        return best[n + 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        System.out.println(cheapestRoster(c, k));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
