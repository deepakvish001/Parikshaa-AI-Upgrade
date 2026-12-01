import java.io.*;
import java.util.*;

// Wrong greedy: "start as early as possible", so it sorts the shows by start time (ties:
// smaller id) and takes each one that fits. One long show that starts first, like 0 to 20,
// blocks 2 short ones, 2 to 4 and 4 to 6, that both fit after each other.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] shows = new int[n][];
        for (int i = 0; i < n; i++) {
            int s = in.nextInt(), e = in.nextInt();
            shows[i] = new int[] {s, e, i + 1};
        }
        Arrays.sort(shows, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[2], y[2]));
        int lastEnd = -1, k = 0;
        int[] chosen = new int[n];
        for (int[] sh : shows) {
            if (sh[0] < lastEnd) continue;
            chosen[k++] = sh[2];
            lastEnd = sh[1];
        }
        StringBuilder out = new StringBuilder();
        out.append(k).append('\n');
        for (int i = 0; i < k; i++) {
            if (i > 0) out.append(' ');
            out.append(chosen[i]);
        }
        System.out.println(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
