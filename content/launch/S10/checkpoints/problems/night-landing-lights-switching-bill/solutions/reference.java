import java.io.*;
import java.util.*;

public class Main {
    // times: "HH:MM" strings. Return the smallest bill.
    static long cheapestNight(String[] times, int d, int w) {
        int[] starts = new int[times.length];
        for (int i = 0; i < times.length; i++) {
            starts[i] = (Integer.parseInt(times[i].substring(0, 2)) + 6) % 24 * 60 + Integer.parseInt(times[i].substring(3));  // viz: turn
        }
        Arrays.sort(starts);
        long bill = (long) w + d;
        for (int i = 1; i < starts.length; i++) {
            int step = starts[i] - starts[i - 1];
            bill += Math.min(step, d) + Math.min(Math.max(step - d, 0), w);  // viz: gap
        }
        return bill;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int w = in.nextInt();
        String[] times = new String[n];
        for (int i = 0; i < n; i++) times[i] = in.next();
        System.out.println(cheapestNight(times, d, w));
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
