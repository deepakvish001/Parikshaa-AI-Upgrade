import java.io.*;
import java.util.*;

public class Main {
    // shows[i] is {s, e}. Return the longest free stretch.
    static long longestQuiet(long T, long c, int[][] shows) {
        Arrays.sort(shows, (a, b) -> Integer.compare(a[0], b[0]));
        long reach = 0, best = 0;
        for (int[] show : shows) {
            best = Math.max(best, show[0] - reach);
            reach = Math.max(reach, show[1] + c);  // viz: show
        }
        return Math.max(best, T - reach);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();
        long c = in.nextLong();
        int[][] shows = new int[n][2];
        for (int i = 0; i < n; i++) {
            shows[i][0] = in.nextInt();
            shows[i][1] = in.nextInt();
        }
        System.out.println(longestQuiet(T, c, shows));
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
