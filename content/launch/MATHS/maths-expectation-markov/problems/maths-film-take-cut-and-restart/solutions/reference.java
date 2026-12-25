import java.io.*;
import java.util.*;

public class Main {
    // t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Return the least expected minutes.
    static double takeMinutes(int n, int r, int[] t, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[m], degree = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[a[i]];
            head[a[i]] = i;
            degree[a[i]]++;
        }
        double[] cost = new double[n + 1], good = new double[n + 1];
        double best = Double.POSITIVE_INFINITY;
        while (true) {
            cost[n] = 0.0;
            good[n] = 1.0;
            for (int v = n - 1; v >= 1; v--) {
                double spend = r, chance = 0.0;
                if (degree[v] > 0) {
                    double sum = 0.0, wins = 0.0;
                    for (int e = head[v]; e >= 0; e = next[e]) {
                        sum += cost[b[e]];
                        wins += good[b[e]];
                    }
                    spend = t[v] + sum / degree[v];
                    chance = wins / degree[v];
                    if (v > 1 && best < Double.POSITIVE_INFINITY && spend - r >= chance * best) {
                        spend = r;
                        chance = 0.0;
                    }
                }
                cost[v] = spend; good[v] = chance;  // viz: mark
            }
            double value = cost[1] / good[1];
            if (value >= best * (1 - 1e-12)) return best;
            best = value;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        int[] t = new int[n + 1], a = new int[m], b = new int[m];
        for (int v = 1; v < n; v++) t[v] = in.nextInt();
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.printf("%.6f%n", takeMinutes(n, r, t, a, b));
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
