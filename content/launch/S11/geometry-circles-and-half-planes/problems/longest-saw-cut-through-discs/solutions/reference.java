import java.io.*;
import java.util.*;

public class Main {
    // discs[i] is {y, r}. Return the largest total length.
    static double bestCut(int[][] discs) {
        int n = discs.length;
        int[] marks = new int[2 * n];
        for (int i = 0; i < n; i++) {
            marks[2 * i] = discs[i][0] - discs[i][1];
            marks[2 * i + 1] = discs[i][0] + discs[i][1];
        }
        Arrays.sort(marks);
        double best = 0;
        double[] ys = new double[n], squares = new double[n];
        for (int g = 0; g + 1 < marks.length; g++) {
            if (marks[g] == marks[g + 1]) continue;
            int k = 0;
            for (int[] d : discs)
                if (d[0] - d[1] <= marks[g] && d[0] + d[1] >= marks[g + 1]) {
                    ys[k] = d[0];
                    squares[k++] = (double) d[1] * d[1];
                }
            if (k == 0) continue;
            double a = marks[g], b = marks[g + 1];
            for (int step = 0; step < 50; step++) {
                double t = (a + b) / 2, slope = 0;
                for (int i = 0; i < k; i++) slope += (ys[i] - t) / Math.sqrt(squares[i] - (t - ys[i]) * (t - ys[i]));
                if (slope > 0) a = t;
                else b = t;
            }
            double t = (a + b) / 2, total = 0;
            for (int i = 0; i < k; i++) total += 2 * Math.sqrt(Math.max(0.0, squares[i] - (t - ys[i]) * (t - ys[i])));
            best = Math.max(best, total);  // viz: gap
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] discs = new int[n][2];
        for (int i = 0; i < n; i++) {
            discs[i][0] = in.nextInt();
            discs[i][1] = in.nextInt();
        }
        System.out.printf("%.9f%n", bestCut(discs));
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
