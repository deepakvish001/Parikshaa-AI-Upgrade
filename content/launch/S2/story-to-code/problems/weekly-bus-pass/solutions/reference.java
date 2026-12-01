import java.io.*;
import java.util.*;

public class Main {
    // Week w (counted from 0) is days 7w .. 7w + 6. The last week may be short.
    static long tripsInWeek(int[] trips, int w) {
        int n = trips.length;
        int start = 7 * w;
        int end = start + 7;
        if (end > n) end = n;
        long s = 0;
        for (int i = start; i < end; i++) s += trips[i];
        return s;
    }

    static long cheapestTotal(int[] trips, long c, long p) {
        int weeks = (trips.length + 6) / 7;
        long total = 0;
        for (int w = 0; w < weeks; w++) {
            long wt = tripsInWeek(trips, w);  // viz: week
            long ticket = c * wt;
            long best = ticket <= p ? ticket : p;
            total += best;  // viz: add
        }
        return total;
    }

    // A week uses a pass only when the pass is strictly cheaper than the tickets.
    static int passWeeks(int[] trips, long c, long p) {
        int weeks = (trips.length + 6) / 7;
        int count = 0;
        for (int w = 0; w < weeks; w++)
            if (p < c * tripsInWeek(trips, w)) count++;
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong(), p = in.nextLong();
        int[] trips = new int[n];
        for (int i = 0; i < n; i++) trips[i] = in.nextInt();
        long total = cheapestTotal(trips, c, p);
        int passes = passWeeks(trips, c, p);
        System.out.println(total + " " + passes);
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
