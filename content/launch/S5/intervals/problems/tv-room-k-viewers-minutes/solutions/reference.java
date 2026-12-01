import java.io.*;
import java.util.*;

public class Main {
    // views[i] = {l, r}; a student watches during [l, r). Returns {peak, crowded minutes}.
    static long[] crowdReport(int[][] views, int k) {
        // Sweep line: +1 when someone sits down, -1 when someone leaves.
        // Each event is packed into one long: x * 2 + (0 for a leave, 1 for an arrival),
        // so at the same minute a leave sorts before an arrival.
        int n = views.length;
        long[] events = new long[2 * n];
        for (int i = 0; i < n; i++) {
            events[2 * i] = (long) views[i][0] * 2 + 1;
            events[2 * i + 1] = (long) views[i][1] * 2;
        }
        Arrays.sort(events);
        int active = 0, peak = 0;
        long prev = 0, crowded = 0;
        for (long e : events) {
            long x = e / 2;
            int d = (e % 2 == 1) ? 1 : -1;
            if (active >= k) {
                // From prev to x the number of watchers did not change, and it was at least k.
                crowded += x - prev;  // viz: crowd
            }
            prev = x;
            active += d;
            if (active > peak) {
                peak = active;  // viz: peak
            }
        }
        return new long[] {peak, crowded};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[][] views = new int[n][2];
            for (int i = 0; i < n; i++) {
                views[i][0] = in.nextInt();
                views[i][1] = in.nextInt();
            }
            long[] res = crowdReport(views, k);
            out.append(res[0]).append(' ').append(res[1]).append('\n');
        }
        System.out.print(out);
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
