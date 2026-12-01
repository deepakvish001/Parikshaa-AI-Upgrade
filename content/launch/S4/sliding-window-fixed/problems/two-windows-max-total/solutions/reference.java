import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        // w[s] = v[s] + ... + v[s + k - 1], the visitors of the block that starts on day s (0-based)
        long[] w = new long[n - k + 1];
        long cur = 0;
        for (int i = 0; i < n; i++) {
            cur += v[i];                    // day i comes in
            if (i >= k) cur -= v[i - k];    // day i - k goes out
            if (i >= k - 1) {
                int s = i - k + 1;
                w[s] = cur;   // viz: window
            }
        }
        // second block starts at s >= k; the first block can be any start 0..s - k
        long leftBest = 0, ans = 0;
        for (int s = k; s <= n - k; s++) {
            leftBest = Math.max(leftBest, w[s - k]);
            ans = Math.max(ans, leftBest + w[s]);   // viz: pair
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
