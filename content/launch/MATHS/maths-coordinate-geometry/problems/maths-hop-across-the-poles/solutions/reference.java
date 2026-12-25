import java.io.*;
import java.util.*;

public class Main {
    // poles[i] is {a, b}. Return the final {x, y}.
    static long[] finalSpot(long x, long y, long k, int[][] poles) {
        long u = x, v = y;
        for (int[] p : poles) {
            u = 2 * p[0] - u;
            v = 2 * p[1] - v;  // viz: hop
        }
        if (poles.length % 2 == 0) return new long[] {x + k * (u - x), y + k * (v - y)};
        if (k % 2 == 1) return new long[] {u, v};
        return new long[] {x, y};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong(), x = in.nextLong(), y = in.nextLong();
        int[][] poles = new int[n][2];
        for (int i = 0; i < n; i++) {
            poles[i][0] = in.nextInt();
            poles[i][1] = in.nextInt();
        }
        long[] spot = finalSpot(x, y, k, poles);
        System.out.println(spot[0] + " " + spot[1]);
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
