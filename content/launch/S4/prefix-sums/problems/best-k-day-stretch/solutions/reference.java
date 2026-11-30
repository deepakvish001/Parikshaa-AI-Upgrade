import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextLong();
        // Days are 1-based: pre[i] = p[1] + ... + p[i], pre[0] = 0. Up to 2 * 10^14, so long.
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + p[i];
        // Days s .. s + k - 1 add up to pre[s + k - 1] - pre[s - 1]. The first start is day 1.
        long best = pre[k] - pre[0];
        int start = 1;  // viz: first
        // The last start is n - k + 1: that window ends on day n.
        for (int s = 2; s <= n - k + 1; s++) {
            long total = pre[s + k - 1] - pre[s - 1];  // viz: window
            if (total > best) {  // strictly larger: on a tie the earlier start stays
                best = total;
                start = s;  // viz: better
            }
        }
        System.out.println(best + " " + start);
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
