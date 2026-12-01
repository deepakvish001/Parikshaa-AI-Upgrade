import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] g = new long[n + 1], c = new long[n + 1];
        for (int i = 1; i <= n; i++) g[i] = in.nextLong();
        for (int i = 1; i <= n; i++) c[i] = in.nextLong();
        // tank and total can reach 2 * 10^14 in size, so long.
        int start = 1;    // the earliest start that has not failed yet
        long tank = 0;    // fuel left on arrival at the next pump, counted from start
        long total = 0;   // fuel given minus fuel used over the whole circle
        for (int i = 1; i <= n; i++) {
            long d = g[i] - c[i];
            total += d;
            tank += d;  // viz: drive
            if (tank < 0) {
                // The road after pump i cannot be driven from start, nor from any pump between start and i.
                start = i + 1;
                tank = 0;  // viz: reset
            }
        }
        System.out.println(total >= 0 ? start : -1);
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
