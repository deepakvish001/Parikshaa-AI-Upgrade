import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the block totals in int. With forecasts near 10^9 a single block already passes
    // 2^31 - 1, wraps around, and the answer is wrong (often negative or far too small).
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[] w = new int[n - k + 1];
        int cur = 0;
        for (int i = 0; i < n; i++) {
            cur += v[i];
            if (i >= k) cur -= v[i - k];
            if (i >= k - 1) w[i - k + 1] = cur;
        }
        int leftBest = 0, ans = 0;
        for (int s = k; s <= n - k; s++) {
            leftBest = Math.max(leftBest, w[s - k]);
            ans = Math.max(ans, leftBest + w[s]);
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
}
