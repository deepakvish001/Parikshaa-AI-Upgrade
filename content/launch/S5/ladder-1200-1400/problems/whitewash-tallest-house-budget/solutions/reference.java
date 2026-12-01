import java.io.*;
import java.util.*;

public class Main {
    // Two pointers: for each right end r, move the left end l up while the run l..r costs too much.
    // The cost is (tallest house in l..r) * (r - l + 1). dq[head..tail) holds indexes with falling
    // heights, so the tallest house of the current run is always h[dq[head]].
    static int[] longestRun(long[] h, long budget) {
        int n = h.length;
        int[] dq = new int[n];
        int head = 0, tail = 0;
        int bestLen = 0, bestStart = 0;
        int l = 0;
        for (int r = 0; r < n; r++) {
            while (tail > head && h[dq[tail - 1]] <= h[r]) tail--;
            dq[tail++] = r;
            while (l <= r && h[dq[head]] * (long) (r - l + 1) > budget) {
                if (dq[head] == l) {
                    head++;  // viz: drop
                }
                l++;  // viz: shrink
            }
            if (r - l + 1 > bestLen) {
                bestLen = r - l + 1;
                bestStart = l + 1;  // viz: best
            }
        }
        return new int[] {bestLen, bestStart};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long budget = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int[] res = longestRun(h, budget);
        System.out.println(res[0] + " " + res[1]);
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
