import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            // Night j is between day j and day j + 1 (0-based). It is a crash when a[j] >= 2 * a[j + 1].
            // A run of k + 1 days starting on day i covers the k nights i .. i + k - 1.
            int cnt = 0;  // crashes among the last k nights
            long ans = 0;
            for (int j = 0; j < n - 1; j++) {
                if (a[j] >= 2 * a[j + 1]) {
                    cnt++;  // viz: crash
                }
                if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;  // night j - k leaves the run
                if (j >= k - 1) {
                    // the run covers nights j - k + 1 .. j, days j - k + 1 .. j + 1
                    if (cnt == 0) {  // viz: run
                        ans++;  // viz: calm
                    }
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
