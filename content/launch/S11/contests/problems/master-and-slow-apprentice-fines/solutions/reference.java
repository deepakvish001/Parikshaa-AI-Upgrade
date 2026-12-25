import java.io.*;
import java.util.*;

public class Main {
    // Order i takes the master t[i] minutes and the apprentice k*t[i]; fine w[i] a minute.
    static long smallestFine(int n, int k, int[] t, int[] w) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(t[a] * w[b], t[b] * w[a]));
        final long big = Long.MAX_VALUE / 4;
        long[] dp = {0};
        int total = 0;
        for (int i : order) {
            int need = t[i];
            long fine = w[i];
            long[] nxt = new long[total + need + 1];  // viz: start
            Arrays.fill(nxt, big);
            for (int x = 0; x <= total; x++) {
                if (dp[x] >= big) continue;
                nxt[x + need] = Math.min(nxt[x + need], dp[x] + fine * (x + need));
                nxt[x] = Math.min(nxt[x], dp[x] + fine * k * (total - x + need));
            }
            dp = nxt;
            total += need;  // viz: done
        }
        long best = big;
        for (long value : dp) best = Math.min(best, value);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] t = new int[n];
        int[] w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(smallestFine(n, k, t, w));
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
