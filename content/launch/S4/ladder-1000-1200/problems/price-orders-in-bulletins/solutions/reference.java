import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        int[] ol = new int[m + 1], orr = new int[m + 1];
        long[] od = new long[m + 1];
        for (int j = 1; j <= m; j++) {
            ol[j] = in.nextInt();
            orr[j] = in.nextInt();
            od[j] = in.nextLong();
        }
        // Step 1: how many times is each order used? +1 at x, -1 at y + 1, then a running sum.
        long[] use = new long[m + 2];
        for (int b = 0; b < k; b++) {
            int x = in.nextInt(), y = in.nextInt();
            use[x] += 1;
            use[y + 1] -= 1;  // viz: bulletin
        }
        // Step 2: order j adds d[j] * times to stalls l..r. Up to 10^15 in all: long.
        long[] add = new long[n + 2];
        long times = 0;
        for (int j = 1; j <= m; j++) {
            times += use[j];
            add[ol[j]] += od[j] * times;
            add[orr[j] + 1] -= od[j] * times;  // viz: order
        }
        // Step 3: a running sum of add gives the total increase of each stall.
        StringBuilder out = new StringBuilder();
        long run = 0;
        for (int i = 1; i <= n; i++) {
            run += add[i];
            long rate = a[i] + run;  // viz: stall
            out.append(rate).append(i == n ? '\n' : ' ');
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
