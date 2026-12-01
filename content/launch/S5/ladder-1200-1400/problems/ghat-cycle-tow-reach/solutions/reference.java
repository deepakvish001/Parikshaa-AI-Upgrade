import java.io.*;
import java.util.*;

public class Main {
    // Walk the road. Every climb first takes a tow; the k biggest climbs so far keep their tows
    // (a min-heap of size k). When there are k + 1, the smallest one is paid with energy instead.
    static int furthestPoint(long[] h, long E, int k) {
        PriorityQueue<Long> tows = new PriorityQueue<>();
        long left = E;
        int n = h.length;
        for (int i = 0; i + 1 < n; i++) {
            long d = h[i + 1] - h[i];
            if (d <= 0) continue;
            tows.add(d);  // viz: climb
            if (tows.size() > k) {
                long small = tows.poll();
                left -= small;  // viz: pay
                if (left < 0) return i;
            }
        }
        return n - 1;
    }

    // Energy to reach the last point: every climb, minus the k biggest ones (they get the tows).
    static long leastEnergy(long[] h, int k) {
        PriorityQueue<Long> top = new PriorityQueue<>();
        long total = 0, kept = 0;
        for (int i = 0; i + 1 < h.length; i++) {
            long d = h[i + 1] - h[i];
            if (d <= 0) continue;
            total += d;
            top.add(d);
            kept += d;
            if (top.size() > k) kept -= top.poll();
        }
        return total - kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long E = in.nextLong();
        int k = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(furthestPoint(h, E, k) + " " + leastEnergy(h, k));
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
