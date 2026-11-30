import java.io.*;
import java.util.*;

public class Main {
    // Bug: starts the answer at 0 instead of Long.MIN_VALUE. When every stretch of k days or more
    // loses, it prints 0, a stretch that does not exist.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextLong();
        long low = pre[0];
        long best = 0;
        for (int i = k; i <= n; i++) {
            low = Math.min(low, pre[i - k]);
            best = Math.max(best, pre[i] - low);
        }
        System.out.println(best);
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
