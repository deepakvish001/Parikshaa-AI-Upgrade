import java.io.*;
import java.util.*;

public class Main {
    // knots[i] is {x, y}. Return the best distance.
    static double widestCut(int[][] knots) {
        int n = knots.length;
        double[] angles = new double[n], far = new double[n], starts = new double[n], ends = new double[n];
        double low = 0, high = 1e9;
        for (int i = 0; i < n; i++) {
            double angle = Math.atan2(knots[i][1], knots[i][0]);
            if (angle < 0) angle += Math.PI;
            if (angle >= Math.PI) angle -= Math.PI;
            angles[i] = angle;
            far[i] = Math.hypot(knots[i][0], knots[i][1]);
            high = Math.min(high, far[i]);  // viz: knot
        }
        for (int step = 0; step < 45; step++) {
            double d = (low + high) / 2, reach = 0;
            for (int i = 0; i < n; i++) {
                double half = Math.asin(Math.min(1.0, d / far[i]));
                double start = angles[i] - half;
                if (start < 0) start += Math.PI;
                starts[i] = start;
                ends[i] = start + 2 * half;
                reach = Math.max(reach, ends[i] - Math.PI);
            }
            // starts and ends can be sorted apart: the i ranges that start first have all ended
            // before starts[i] exactly when the i-th smallest end is before it
            Arrays.sort(starts);
            Arrays.sort(ends);
            boolean open = false;
            for (int i = 0; i < n; i++)
                if (starts[i] > reach && (i == 0 || starts[i] > ends[i - 1])) {
                    open = true;
                    break;
                }
            double top = Math.max(reach, ends[n - 1]);
            if (open || top < Math.PI) low = d;
            else high = d;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] knots = new int[n][2];
        for (int i = 0; i < n; i++) {
            knots[i][0] = in.nextInt();
            knots[i][1] = in.nextInt();
        }
        System.out.printf("%.9f%n", widestCut(knots));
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
