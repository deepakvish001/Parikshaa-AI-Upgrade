import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];   // a[0..n-1]: the earning of each day
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // right[i] = the best block that lies inside days i..n-1 (Kadane run from the right end)
        long[] right = new long[n];
        long run = 0;   // best block that starts on day i
        for (int i = n - 1; i >= 0; i--) {
            run = a[i] + Math.max(run, 0L);   // start fresh on day i, or extend the block that starts on day i + 1
            right[i] = (i == n - 1) ? run : Math.max(right[i + 1], run);   // viz: right
        }
        // left to right: cur = best block that ends on day i, leftBest = best block inside days 0..i
        long cur = 0, leftBest = Long.MIN_VALUE, ans = Long.MIN_VALUE;
        for (int i = 0; i + 1 < n; i++) {   // the Maths club ends by day i, the Art club starts after it
            cur = a[i] + Math.max(cur, 0L);
            leftBest = Math.max(leftBest, cur);
            ans = Math.max(ans, leftBest + right[i + 1]);   // viz: split
        }
        System.out.println(ans);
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
