import java.io.*;
import java.util.*;

public class Main {
    // Bug: the idea is right, but the prefix sums are int. With results near 10^9 the prefix
    // passes 2^31 - 1 after 3 days and wraps around, so the differences are wrong.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] pre = new int[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + in.nextInt();
        int low = pre[0];
        int best = Integer.MIN_VALUE;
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
}
