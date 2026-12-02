import java.io.*;
import java.util.*;

// Mistake: counts calm nights in a row, and when a crash ends a streak of L calm nights it adds
// L - k + 1 runs. But the last streak, the one that reaches the last day, is never followed by a
// crash, so it is never added. On 5 6 7 8 9 10 11 with k = 3 it prints 0 instead of 4.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            long ans = 0;
            int streak = 0;
            for (int j = 0; j < n - 1; j++) {
                if (a[j] < 2 * a[j + 1]) {
                    streak++;
                } else {
                    if (streak >= k) ans += streak - k + 1;
                    streak = 0;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
