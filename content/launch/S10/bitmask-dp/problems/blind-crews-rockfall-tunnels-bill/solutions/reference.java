import java.io.*;
import java.util.*;

public class Main {
    // crew j charges fee[j] and works on the tunnels in list[j].
    static double cheapestClearing(int n, int[] fee, int[][] list) {
        int full = (1 << n) - 1, covered = 0;
        int m = fee.length;
        int[] masks = new int[m];
        double[] cost = new double[m];
        for (int j = 0; j < m; j++) {
            for (int t : list[j]) masks[j] |= 1 << (t - 1);
            covered |= masks[j];
            cost[j] = (double) fee[j] * list[j].length;
        }
        if (covered != full) return -1;
        double[] expect = new double[full + 1];
        for (int done = full - 1; done >= 0; done--) {
            double best = 1e18;
            for (int j = 0; j < m; j++) {
                int rest = masks[j] & ~done;
                if (rest == 0) continue;
                double total = cost[j];
                int fresh = Integer.bitCount(rest);
                for (; rest != 0; rest &= rest - 1) total += expect[done | (rest & -rest)];
                double value = total / fresh;  // viz: crew
                best = Math.min(best, value);
            }
            expect[done] = best;
        }
        return expect[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] fee = new int[m];
        int[][] list = new int[m][];
        for (int j = 0; j < m; j++) {
            fee[j] = in.nextInt();
            list[j] = new int[in.nextInt()];
            for (int i = 0; i < list[j].length; i++) list[j][i] = in.nextInt();
        }
        double answer = cheapestClearing(n, fee, list);
        if (answer < 0) System.out.println(-1);
        else System.out.printf("%.9f%n", answer);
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
