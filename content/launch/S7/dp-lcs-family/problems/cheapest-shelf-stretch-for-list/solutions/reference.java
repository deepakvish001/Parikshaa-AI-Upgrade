import java.io.*;
import java.util.*;

public class Main {
    // returns {smallest rent, first position}, or {-1, 0}
    static long[] cheapestStretch(String s, String t, int[] cost) {
        int n = s.length(), m = t.length();
        char[] u = s.toCharArray(), v = t.toCharArray();
        int[] start = new int[m + 1];
        Arrays.fill(start, -1);
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + cost[i];
        long best = -1, first = 0;
        for (int i = 0; i < n; i++) {
            start[0] = i;
            for (int j = m; j >= 1; j--)
                if (v[j - 1] == u[i]) start[j] = start[j - 1];
            if (u[i] == v[m - 1] && start[m] >= 0) {
                long rent = before[i + 1] - before[start[m]];
                if (best < 0 || rent < best) {
                    best = rent;
                    first = start[m] + 1;
                }
            }
            int latest = start[m];  // viz: stall
        }
        return new long[] {best, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        int[] cost = new int[s.length()];
        for (int i = 0; i < cost.length; i++) cost[i] = in.nextInt();
        long[] answer = cheapestStretch(s, t, cost);
        System.out.println(answer[0] + " " + answer[1]);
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
