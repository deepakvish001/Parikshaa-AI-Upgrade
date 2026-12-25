import java.io.*;
import java.util.*;

public class Main {
    static int compare(long ax, long ay, long bx, long by) {
        int ha = ay > 0 || (ay == 0 && ax > 0) ? 0 : 1;
        int hb = by > 0 || (by == 0 && bx > 0) ? 0 : 1;
        if (ha != hb) return ha - hb;
        // compare ax * by with ay * bx in 128 bits
        long high = Math.multiplyHigh(ax, by), low = ax * by;
        long otherHigh = Math.multiplyHigh(ay, bx), otherLow = ay * bx;
        int c = high != otherHigh ? Long.compare(high, otherHigh) : Long.compareUnsigned(low, otherLow);
        return -Integer.signum(c);
    }

    // Plant i + 1 is at (x[i], y[i]). Return the number of the best first plant.
    static int bestFlower(int k, long[] x, long[] y) {
        int n = x.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (i, j) -> {
            int c = compare(x[i], y[i], x[j], y[j]);
            return c != 0 ? c : Integer.compare(i, j);
        });
        long bd = 0, bc = 0;
        int answer = 0;
        for (int p = 0; p < n; p++) {
            int i = order[p];
            if (p > 0 && compare(x[order[p - 1]], y[order[p - 1]], x[i], y[i]) == 0) continue;
            int j = order[(p + k - 1) % n];
            long d = x[i] * x[j] + y[i] * y[j], c = x[i] * y[j] - y[i] * x[j];
            int way = answer == 0 ? -1 : compare(d, c, bd, bc);
            if (way < 0 || (way == 0 && i + 1 < answer)) {
                bd = d;
                bc = c;
                answer = i + 1;
            }
            int width = p + answer;  // viz: window
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(bestFlower(k, x, y));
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
