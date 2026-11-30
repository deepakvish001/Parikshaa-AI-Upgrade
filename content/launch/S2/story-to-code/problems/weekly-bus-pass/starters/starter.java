import java.io.*;
import java.util.*;

public class Main {
    // Return the trips of week w (counted from 0): days 7w .. 7w + 6. The last week may be short.
    static long tripsInWeek(int[] trips, int w) {
        // TODO: your code here
        return 0;
    }

    // Return the smallest total cost: for each week, the cheaper of tickets (c per trip) and the pass (p).
    static long cheapestTotal(int[] trips, long c, long p) {
        // TODO: your code here
        return 0;
    }

    // Return how many weeks use a pass (only when the pass is strictly cheaper).
    static int passWeeks(int[] trips, long c, long p) {
        // TODO: your code here
        return 0;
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
