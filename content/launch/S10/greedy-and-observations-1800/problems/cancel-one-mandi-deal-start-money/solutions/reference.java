import java.io.*;
import java.util.*;

public class Main {
    // Deals are indexed from 0. Return the smallest starting money, at most one deal cancelled.
    static long leastStart(long[] need, long[] gain) {
        int n = need.length;
        long[][] order = new long[n][];
        for (int i = 0; i < n; i++) {
            if (gain[i] >= 0) order[i] = new long[] {0, need[i], need[i], gain[i]};
            else order[i] = new long[] {1, -need[i] - gain[i], need[i], gain[i]};
        }
        Arrays.sort(order, (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        long[] wants = new long[n];
        long[] later = new long[n + 1];
        long money = 0;
        for (int j = 0; j < n; j++) {
            wants[j] = order[j][2] - money;  // viz: want
            money += order[j][3];
        }
        later[n] = -(1L << 60);
        for (int j = n - 1; j >= 0; j--) later[j] = Math.max(later[j + 1], wants[j]);
        long best = Math.max(0, later[0]), before = 0;
        for (int j = 0; j < n; j++) {
            best = Math.min(best, Math.max(before, later[j + 1] + order[j][3]));  // viz: drop
            before = Math.max(before, wants[j]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] need = new long[n];
        long[] gain = new long[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextLong();
            gain[i] = in.nextLong();
        }
        System.out.println(leastStart(need, gain));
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
