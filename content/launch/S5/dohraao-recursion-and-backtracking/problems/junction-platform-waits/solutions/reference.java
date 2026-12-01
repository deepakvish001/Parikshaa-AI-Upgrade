import java.io.*;
import java.util.*;

public class Main {
    // Returns {trains that waited, total minutes of waiting}.
    static long[] platformWaits(long[] mainTimes, long[] branchTimes, long a, long b) {
        // Both lists are sorted. Merge them with two pointers: the train that arrives
        // first uses the platform first, and on a tie the main-line train goes first.
        int n = mainTimes.length, m = branchTimes.length;
        int i = 0, j = 0;
        long freeAt = 0;  // the minute the platform is free again
        long waited = 0;
        long total = 0;  // can reach about 5 * 10^13: long
        while (i < n || j < m) {
            long arrive, dur;
            if (j == m || (i < n && mainTimes[i] <= branchTimes[j])) {
                arrive = mainTimes[i]; dur = a;  // viz: main
                i++;
            } else {
                arrive = branchTimes[j]; dur = b;  // viz: branch
                j++;
            }
            // The train starts when it has arrived and the platform is free.
            long start = Math.max(arrive, freeAt);
            long wait = start - arrive;
            if (wait > 0) {
                waited++;
                total += wait;
            }
            freeAt = start + dur;  // viz: serve
        }
        return new long[] {waited, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long a = in.nextLong(), b = in.nextLong();
        long[] mainTimes = new long[n], branchTimes = new long[m];
        for (int i = 0; i < n; i++) mainTimes[i] = in.nextLong();
        for (int j = 0; j < m; j++) branchTimes[j] = in.nextLong();
        long[] res = platformWaits(mainTimes, branchTimes, a, b);
        System.out.println(res[0] + " " + res[1]);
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
