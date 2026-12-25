import java.io.*;
import java.util.*;

public class Main {
    // need[i] and food[i] belong to village i (0-based). Return {parcels, stamina}.
    static long[] bestRound(long cap, long start, long[] need, long[] food) {
        int n = need.length;
        long[] best = new long[1 << n];
        Arrays.fill(best, -1);
        best[0] = start;
        long count = 0, left = start;
        for (int mask = 0; mask < (1 << n); mask++) {
            long now = best[mask];
            if (now < 0) continue;
            int done = Integer.bitCount(mask);
            if (done > count || (done == count && now > left)) {
                count = done;
                left = now;
            }
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0 || now < need[i]) continue;
                long after = Math.min(cap, now - need[i] + food[i]);  // viz: go
                best[mask | 1 << i] = Math.max(best[mask | 1 << i], after);
            }
        }
        return new long[] {count, left};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long cap = in.nextLong(), start = in.nextLong();
        long[] need = new long[n], food = new long[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextLong();
            food[i] = in.nextLong();
        }
        long[] answer = bestRound(cap, start, need, food);
        System.out.println(answer[0] + " " + answer[1]);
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
