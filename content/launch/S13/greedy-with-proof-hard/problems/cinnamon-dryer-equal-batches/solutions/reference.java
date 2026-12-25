import java.io.*;
import java.util.*;

public class Main {
    // Can every batch end at its deadline plus delay? Arrival i is at minute t[i] with deadline ends[first[i]], latest first.
    static boolean possible(long delay, long p, long[] t, int[] first, long[] ends) {
        int m = ends.length, regions = 0;
        // latest[x]: the latest start of the first batch, when the batches so far with
        // deadline ends[x] or earlier are packed backwards from that deadline
        long[] latest = new long[m];
        int[] seen = new int[m];  // how many regions latest[x] has passed
        long[] low = new long[t.length], high = new long[t.length];  // no batch may start strictly between
        for (int x = 0; x < m; x++) latest[x] = ends[x] + delay;
        for (int i = 0; i < t.length; i++) {
            long least = Long.MAX_VALUE;
            for (int x = first[i]; x < m; x++) {
                long c = latest[x] - p;
                int y = seen[x];
                while (y < regions && c < high[y]) {
                    if (c > low[y]) c = low[y];
                    y++;
                }
                seen[x] = y;
                latest[x] = c;
                least = Math.min(least, c);
            }
            if (least < t[i]) return false;
            if (least < t[i] + p) {
                low[regions] = least - p;
                high[regions++] = t[i];
            }
        }
        return true;
    }

    // r and d are 0-based. Return the smallest possible largest delay.
    static long leastDelay(long p, long[] r, long[] d) {
        int n = r.length;
        long[] ends = Arrays.stream(d).distinct().sorted().toArray();
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Long.compare(r[b], r[a]));
        long[] t = new long[n];
        int[] first = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = r[order[i]];
            first[i] = Arrays.binarySearch(ends, d[order[i]]);
        }
        long small = 0, large = Math.max(0, t[0] + n * p - ends[0]);
        while (small < large) {
            long middle = (small + large) / 2;
            boolean works = possible(middle, p, t, first, ends);  // viz: try
            if (works) large = middle;
            else small = middle + 1;
        }
        return small;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong();
        long[] r = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) {
            r[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        System.out.println(leastDelay(p, r, d));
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
