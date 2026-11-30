import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        // d has n + 2 boxes: stops 1..n, plus d[n + 1] for a group that rides to the last stop.
        long[] d = new long[n + 2];
        long[] load = new long[n + 1];
        for (int j = 0; j < m; j++) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            d[l] += x;  // x people get on at stop l
            d[r + 1] -= x;  // viz: add
        }
        // The load at stop i is d[1] + d[2] + ... + d[i]: a running total, one pass.
        long run = 0;
        for (int i = 1; i <= n; i++) {
            run += d[i];
            load[i] = run;  // viz: stop
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            out.append(load[i]).append(i == n ? '\n' : ' ');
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
