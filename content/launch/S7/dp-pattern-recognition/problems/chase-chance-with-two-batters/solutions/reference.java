import java.io.*;
import java.util.*;

public class Main {
    static double winChance(int balls, int runs, int[] a, int[] b) {
        double[][] later = new double[runs + 1][2];
        double[][] now = new double[runs + 1][2];
        later[0][0] = later[0][1] = now[0][0] = now[0][1] = 1;
        for (int ball = balls - 1; ball >= 0; ball--) {
            int over = ball % 6 == 5 ? 1 : 0;
            for (int need = 1; need <= runs; need++) {
                for (int who = 0; who < 2; who++) {
                    int[] p = who == 0 ? a : b;
                    int stay = who ^ over;
                    now[need][who] = (p[0] * later[need][stay] + p[1] * later[need - 1][stay ^ 1] + p[2] * later[Math.max(need - 2, 0)][stay] + p[3] * later[Math.max(need - 4, 0)][stay]) / 100.0;  // viz: ball
                }
            }
            double[][] swap = later;
            later = now;
            now = swap;
        }
        return later[runs][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int balls = in.nextInt();
        int runs = in.nextInt();
        int[] a = new int[5];
        int[] b = new int[5];
        for (int i = 0; i < 5; i++) a[i] = in.nextInt();
        for (int i = 0; i < 5; i++) b[i] = in.nextInt();
        System.out.println(String.format("%.9f", winChance(balls, runs, a, b)));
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
