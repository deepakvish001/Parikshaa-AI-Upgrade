import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Each show is {start, end, id}.
        int[][] shows = new int[n][];
        for (int i = 0; i < n; i++) {
            int s = in.nextInt(), e = in.nextInt();
            shows[i] = new int[] {s, e, i + 1};
        }
        // Earliest end first; on the same end time, the smaller id first.
        Arrays.sort(shows, (x, y) -> x[1] != y[1] ? Integer.compare(x[1], y[1]) : Integer.compare(x[2], y[2]));
        int lastEnd = -1;  // nothing chosen yet; every start time is >= 0
        int[] chosen = new int[n];
        int k = 0;
        for (int[] sh : shows) {
            int s = sh[0], e = sh[1], id = sh[2];
            if (s < lastEnd) {
                continue;  // viz: clash
            }
            // s >= lastEnd: a show may start exactly when the previous one ends.
            chosen[k++] = id;
            lastEnd = e;  // viz: take
        }
        StringBuilder out = new StringBuilder();
        out.append(k).append('\n');
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(chosen[i]);
        }
        out.append('\n');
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
