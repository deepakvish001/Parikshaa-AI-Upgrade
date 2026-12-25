import java.io.*;
import java.util.*;

public class Main {
    // every lot needs p minutes; lot i arrives at r[i] and must be done by d[i]
    static long closingMinute(long p, long[] r, long[] d) {
        int n = r.length;
        long[][] lots = new long[n][];
        for (int i = 0; i < n; i++) lots[i] = new long[] {r[i], d[i]};
        Arrays.sort(lots, (a, b) -> Long.compare(a[0], b[0]));
        long[] dues = Arrays.stream(d).sorted().distinct().toArray();
        long[] start = dues.clone();
        int m = dues.length, first = m, size = 0;
        long[] lows = new long[n], highs = new long[n];  // no start strictly inside; rightmost first
        for (int i = n - 1; i >= 0;) {
            long release = lots[i][0];
            while (i >= 0 && lots[i][0] == release) {
                int k = Arrays.binarySearch(dues, lots[i][1]);
                first = Math.min(first, k);
                for (int j = k; j < m; j++) {
                    long s = start[j] - p;
                    int lo = 0, hi = size;
                    while (lo < hi) {
                        int mid = (lo + hi) / 2;
                        if (highs[mid] > s) lo = mid + 1;
                        else hi = mid;
                    }
                    if (lo > 0 && lows[lo - 1] < s) s = lows[lo - 1];
                    start[j] = s;
                }
                i--;
            }
            long latest = Long.MAX_VALUE;
            for (int j = first; j < m; j++) latest = Math.min(latest, start[j]);
            if (latest < release) return -1;
            if (latest < release + p) {  // viz: gap
                long low = latest - p, high = release;
                while (size > 0 && high > lows[size - 1]) {
                    high = Math.max(high, highs[size - 1]);
                    size--;
                }
                lows[size] = low;
                highs[size] = high;
                size++;
            }
        }
        long now = 0;
        int at = 0, gap = size - 1;
        PriorityQueue<Long> waiting = new PriorityQueue<>();
        for (int done = 0; done < n; done++) {
            if (waiting.isEmpty()) now = Math.max(now, lots[at][0]);
            while (gap >= 0 && highs[gap] <= now) gap--;
            if (gap >= 0 && lows[gap] < now) now = highs[gap];
            while (at < n && lots[at][0] <= now) waiting.add(lots[at++][1]);
            long due = waiting.poll();
            if (now + p > due) return -1;  // viz: weigh
            now += p;
        }
        return now;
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
        System.out.println(closingMinute(p, r, d));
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
