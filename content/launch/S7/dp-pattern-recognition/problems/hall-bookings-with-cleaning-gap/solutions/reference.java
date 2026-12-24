import java.io.*;
import java.util.*;

public class Main {
    static long bestFees(int[][] shows, int g) {
        Arrays.sort(shows, (a, b) -> Integer.compare(a[1], b[1]));
        int n = shows.length;
        long[] best = new long[n + 1];
        for (int i = 0; i < n; i++) {
            int limit = shows[i][0] - g, lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (shows[mid][1] <= limit) lo = mid + 1;
                else hi = mid;
            }
            best[i + 1] = Math.max(best[i], best[lo] + shows[i][2]);  // viz: show
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt();
        int[][] shows = new int[n][3];
        for (int[] s : shows)
            for (int k = 0; k < 3; k++) s[k] = in.nextInt();
        System.out.println(bestFees(shows, g));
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
