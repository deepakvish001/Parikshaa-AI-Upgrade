import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the pay of slot i, k is the largest meter value allowed. Return the most money.
    static long bestEarning(long[] p, int k) {
        k = Math.min(k, p.length);
        long low = Long.MIN_VALUE / 4;
        long[] best = new long[k + 1], now = new long[k + 1];
        Arrays.fill(best, low);
        best[0] = 0;
        for (long pay : p) {
            Arrays.fill(now, low);
            for (int t = 0; t <= k; t++) {
                int down = Math.max(0, t - 2);
                now[down] = Math.max(now[down], best[t]);
                if (t < k) now[t + 1] = Math.max(now[t + 1], best[t] + pay);
            }
            long[] swap = best; best = now; now = swap;  // viz: slot
        }
        long answer = 0;
        for (long x : best) answer = Math.max(answer, x);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(bestEarning(p, k));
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
