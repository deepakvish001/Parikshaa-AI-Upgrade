import java.io.*;
import java.util.*;

public class Main {
    static long spots(long a, long b, long c, long e) {
        b = -b;
        e = -e;
        if (a > b || c > e) return 0;
        long evenU = (b >> 1) - ((a - 1) >> 1);
        long evenV = (e >> 1) - ((c - 1) >> 1);
        return evenU * evenV + (b - a + 1 - evenU) * (e - c + 1 - evenV);
    }
    // Bird i stands at (x[i], y[i]) and is heard up to distance d[i]. Return the number of good spots.
    static long countSpots(int n, long[] x, long[] y, long[] d) {
        long[][] side = new long[n][];
        for (int i = 0; i < n; i++) {
            long u = x[i] + y[i], v = x[i] - y[i];
            side[i] = new long[] {u - d[i], -(u + d[i]), v - d[i], -(v + d[i])};
        }
        long[] first = new long[4], second = new long[4];
        for (int k = 0; k < 4; k++) {
            first[k] = second[k] = Long.MIN_VALUE;
            for (int i = 0; i < n; i++) {
                long value = side[i][k];
                if (value >= first[k]) {
                    second[k] = first[k];
                    first[k] = value;
                } else if (value > second[k]) {
                    second[k] = value;
                }
            }
        }
        long every = spots(first[0], first[1], first[2], first[3]);
        long total = every;
        long[] bound = new long[4];
        for (int i = 0; i < n; i++) {
            for (int k = 0; k < 4; k++) bound[k] = side[i][k] == first[k] ? second[k] : first[k];
            total += spots(bound[0], bound[1], bound[2], bound[3]) - every;  // viz: bird
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        System.out.println(countSpots(n, x, y, d));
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
