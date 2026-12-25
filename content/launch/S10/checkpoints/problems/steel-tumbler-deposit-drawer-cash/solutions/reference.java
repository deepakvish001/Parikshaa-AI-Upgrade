import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest starting cash when at most one person may move to the front.
    static long smallestCash(long[] x) {
        int n = x.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + x[i];
        long[] after = total.clone();
        for (int i = n - 1; i >= 0; i--) after[i] = Math.min(after[i], after[i + 1]);
        long best = after[0], before = 0;
        for (int j = 1; j <= n; j++) {
            long low = Math.min(x[j - 1] + before, after[j]);  // viz: move
            best = Math.max(best, low);
            before = Math.min(before, total[j]);
        }
        return Math.max(0L, -best);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        System.out.println(smallestCash(x));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
