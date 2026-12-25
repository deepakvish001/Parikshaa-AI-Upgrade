import java.io.*;
import java.util.*;

public class Main {
    static long cost(long x, int[] pos, int[] reach, int[] rate) {
        long total = 0;
        for (int i = 0; i < pos.length; i++) total += rate[i] * Math.max(0, Math.abs(x - pos[i]) - reach[i]);
        return total;
    }

    // Return the length of the affordable positions, or -1.
    static double goodStretch(int[] pos, int[] reach, int[] rate, long budget) {
        long slope = 0;
        for (int r : rate) {
            slope += r;  // viz: bay
        }
        long edge = 2000000;
        long low = -edge, high = edge;
        while (low < high) {
            long mid = (low + high) >> 1;
            if (cost(mid + 1, pos, reach, rate) >= cost(mid, pos, reach, rate)) high = mid;
            else low = mid + 1;
        }
        long best = low;
        if (cost(best, pos, reach, rate) > budget) return -1;
        double[] ends = new double[2];
        for (int k = 0; k < 2; k++) {
            int side = k == 0 ? -1 : 1;
            long far = side * edge;
            long f = cost(far, pos, reach, rate);
            if (f <= budget) {
                ends[k] = far + side * (double) (budget - f) / slope;
                continue;
            }
            long inside = best, outside = far;
            while (Math.abs(outside - inside) > 1) {
                long mid = (inside + outside) / 2;
                if (cost(mid, pos, reach, rate) <= budget) inside = mid;
                else outside = mid;
            }
            long a = cost(inside, pos, reach, rate), b = cost(outside, pos, reach, rate);
            ends[k] = inside + side * (double) (budget - a) / (b - a);
        }
        return ends[1] - ends[0];  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long budget = in.nextLong();
        int[] pos = new int[n], reach = new int[n], rate = new int[n];
        for (int i = 0; i < n; i++) {
            pos[i] = in.nextInt();
            reach[i] = in.nextInt();
            rate[i] = in.nextInt();
        }
        double answer = goodStretch(pos, reach, rate, budget);
        System.out.println(answer == -1 ? "-1" : String.format(java.util.Locale.US, "%.9f", answer));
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
