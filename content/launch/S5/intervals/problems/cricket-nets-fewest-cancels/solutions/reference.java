import java.io.*;
import java.util.*;

public class Main {
    // bookings[i] = {l, r}; a session uses the net during [l, r), so a session may start when another ends.
    static int fewestCancels(int[][] bookings) {
        // Greedy by end: keep the session that frees the net earliest, cancel what clashes with the kept ones.
        Arrays.sort(bookings, (x, y) -> Integer.compare(x[1], y[1]));
        int freeAt = 0;  // the net is free from this minute on
        int cancelled = 0;
        for (int[] b : bookings) {
            int l = b[0], r = b[1];
            if (l >= freeAt) {
                // No clash with the last kept session: keep this one.
                freeAt = r;  // viz: keep
            } else {
                // Starts before the net is free: cancel it.
                cancelled += 1;  // viz: cancel
            }
        }
        return cancelled;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[][] bookings = new int[n][2];
            for (int i = 0; i < n; i++) {
                bookings[i][0] = in.nextInt();
                bookings[i][1] = in.nextInt();
            }
            out.append(fewestCancels(bookings)).append('\n');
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
