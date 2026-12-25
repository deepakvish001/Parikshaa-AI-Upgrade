import java.io.*;
import java.util.*;

public class Main {
    static double gain(int[] p, int[] t, int i) {
        return (double) (t[i] - p[i]) / ((double) t[i] * (t[i] + 1));
    }

    // p[i] of the t[i] students of class i pass. Return the best average rate.
    static double bestAverage(int[] p, int[] t, int m) {
        PriorityQueue<double[]> heap = new PriorityQueue<>((a, b) -> Double.compare(b[0], a[0]));
        for (int i = 0; i < p.length; i++) heap.add(new double[] {gain(p, t, i), i});
        for (int k = 0; k < m; k++) {
            double[] top = heap.poll();
            int i = (int) top[1];
            p[i]++; t[i]++;  // viz: join
            top[0] = gain(p, t, i);
            heap.add(top);
        }
        double sum = 0;
        for (int i = 0; i < p.length; i++) sum += (double) p[i] / t[i];
        return sum / p.length;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] p = new int[n], t = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        System.out.printf("%.6f%n", bestAverage(p, t, m));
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
