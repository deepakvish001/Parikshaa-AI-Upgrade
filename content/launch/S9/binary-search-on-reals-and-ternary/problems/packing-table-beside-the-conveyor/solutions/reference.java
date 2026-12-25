import java.io.*;
import java.util.*;

public class Main {
    static double cost(double p, int[] x, int[] y, int[] w) {
        double total = 0;
        for (int i = 0; i < x.length; i++) total += w[i] * Math.sqrt((p - x[i]) * (p - x[i]) + (double) y[i] * y[i]);
        return total;
    }

    // Return the smallest total walking.
    static double bestTableCost(int[] x, int[] y, int[] w) {
        double low = 10001, high = -10001;
        for (int a : x) {
            low = Math.min(low, a); high = Math.max(high, a);  // viz: shelf
        }
        for (int it = 0; it < 90; it++) {
            double third = (high - low) / 3;
            double left = low + third, right = high - third;
            if (cost(left, x, y, w) < cost(right, x, y, w)) high = right;
            else low = left;
        }
        return cost(low, x, y, w);  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], y = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(String.format(java.util.Locale.US, "%.9f", bestTableCost(x, y, w)));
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
