import java.io.*;
import java.util.*;

public class Main {
    static double score(int[] x, int[] w, int k, double p, double[] risk) {
        int n = x.length;
        for (int i = 0; i < n; i++) risk[i] = w[i] * Math.abs(x[i] - p);
        Arrays.sort(risk);
        double sum = 0;
        for (int i = n - k; i < n; i++) sum += risk[i];
        return sum;
    }

    // x[i] is the place and w[i] the urgency of village i. Return the smallest score.
    static double bestCost(int n, int k, int[] x, int[] w) {
        double lo = x[0], hi = x[0];
        for (int place : x) {
            lo = Math.min(lo, place);
            hi = Math.max(hi, place);  // viz: span
        }
        double[] risk = new double[n];
        for (int step = 0; step < 70; step++) {
            double third = (hi - lo) / 3;
            double left = lo + third, right = hi - third;
            if (score(x, w, k, left, risk) < score(x, w, k, right, risk)) hi = right;
            else lo = left;
        }
        return score(x, w, k, lo, risk);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] x = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(String.format("%.9f", bestCost(n, k, x, w)));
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
