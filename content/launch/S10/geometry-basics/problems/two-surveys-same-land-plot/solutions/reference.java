import java.io.*;
import java.util.*;

public class Main {
    static long[][] normal(long[] x, long[] y) {
        int k = x.length;
        long[][] found = new long[k][];
        int size = 0;
        for (int i = 0; i < k; i++) {
            int h = (i + k - 1) % k, j = (i + 1) % k;
            long turn = (x[i] - x[h]) * (y[j] - y[h]) - (y[i] - y[h]) * (x[j] - x[h]);
            if (turn != 0) found[size++] = new long[] {x[i], y[i]};  // viz: corner
        }
        int low = 0;
        for (int i = 1; i < size; i++) {
            if (found[i][0] < found[low][0] || (found[i][0] == found[low][0] && found[i][1] < found[low][1])) low = i;
        }
        // the turn at the smallest corner tells the direction of the walk
        long[] p = found[(low + size - 1) % size], q = found[low], r = found[(low + 1) % size];
        long way = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
        int step = way > 0 ? 1 : size - 1;
        long[][] result = new long[size][];
        for (int i = 0; i < size; i++) result[i] = found[(int) ((low + (long) i * step) % size)];
        return result;
    }

    // The two lists of posts. Return true if they describe the same plot.
    static boolean sameLand(long[] ax, long[] ay, long[] bx, long[] by) {
        return Arrays.deepEquals(normal(ax, ay), normal(bx, by));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] ax = new long[n], ay = new long[n];
        for (int i = 0; i < n; i++) {
            ax[i] = in.nextLong();
            ay[i] = in.nextLong();
        }
        int m = in.nextInt();
        long[] bx = new long[m], by = new long[m];
        for (int i = 0; i < m; i++) {
            bx[i] = in.nextLong();
            by[i] = in.nextLong();
        }
        System.out.println(sameLand(ax, ay, bx, by) ? "YES" : "NO");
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
