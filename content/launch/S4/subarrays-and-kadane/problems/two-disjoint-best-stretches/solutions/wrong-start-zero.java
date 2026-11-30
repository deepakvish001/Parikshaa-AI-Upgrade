import java.io.*;
import java.util.*;

public class Main {
    // Bug: starts the best totals at 0, as if a club could pick no day at all. When every day is a
    // loss the true answer is negative, but this prints 0.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] right = new long[n + 1];
        long run = 0;
        for (int i = n - 1; i >= 0; i--) {
            run = Math.max(0L, run + a[i]);
            right[i] = Math.max(right[i + 1], run);
        }
        long cur = 0, leftBest = 0, ans = 0;
        for (int i = 0; i + 1 < n; i++) {
            cur = Math.max(0L, cur + a[i]);
            leftBest = Math.max(leftBest, cur);
            ans = Math.max(ans, leftBest + right[i + 1]);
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
