import java.io.*;
import java.util.*;

public class Main {
    static double angleKey(long u, long v) {
        double part = (double) u / (double) (Math.abs(u) + Math.abs(v));
        return (v > 0 || (v == 0 && u < 0)) ? 1 - part : 3 + part;
    }

    // points[i] is {x, y, w}. Return the largest total seen.
    static long bestView(int[][] points) {
        long current = 0, best = Long.MIN_VALUE;
        double[][] events = new double[2 * points.length][];
        int m = 0;
        for (int[] p : points) {
            int x = p[0], y = p[1], w = p[2];
            if (x > 0 || (x == 0 && y > 0)) current += w;
            events[m++] = new double[] {angleKey(y, -x), 1, w};
            events[m++] = new double[] {angleKey(-y, x), 0, -w};
        }
        Arrays.sort(events, (a, b) -> a[0] != b[0] ? Double.compare(a[0], b[0]) : Double.compare(a[1], b[1]));
        for (int i = 0; i < m; i++) {
            current += (long) events[i][2];  // viz: turn
            boolean last = i + 1 == m || events[i + 1][0] != events[i][0] || events[i + 1][1] != events[i][1];
            if (last) best = Math.max(best, current);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] points = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) points[i][j] = in.nextInt();
        System.out.println(bestView(points));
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
