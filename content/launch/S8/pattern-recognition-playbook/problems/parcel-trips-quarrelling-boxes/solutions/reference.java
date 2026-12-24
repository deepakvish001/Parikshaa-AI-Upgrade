import java.io.*;
import java.util.*;

public class Main {
    static int fewestTrips(int W, int[] w, int[] x, int[] y) {
        int n = w.length;
        int[] hate = new int[n];
        for (int i = 0; i < x.length; i++) {
            hate[x[i] - 1] |= 1 << (y[i] - 1);
            hate[y[i] - 1] |= 1 << (x[i] - 1);
        }
        int size = 1 << n;
        long[] total = new long[size];
        boolean[] good = new boolean[size];
        good[0] = true;
        for (int mask = 1; mask < size; mask++) {
            int i = Integer.numberOfTrailingZeros(mask), rest = mask & (mask - 1);
            total[mask] = total[rest] + w[i];
            good[mask] = good[rest] && (hate[i] & rest) == 0 && total[mask] <= W;
        }
        int[] best = new int[size];
        for (int mask = 1; mask < size; mask++) {
            int low = mask & -mask, others = mask ^ low, trips = n;
            for (int sub = others;; sub = (sub - 1) & others) {
                if (good[sub | low]) trips = Math.min(trips, best[others ^ sub] + 1);
                if (sub == 0) break;
            }
            best[mask] = trips;  // viz: set
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt(), k = in.nextInt();
        int[] w = new int[n], x = new int[k], y = new int[k];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < k; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(fewestTrips(W, w, x, y));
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
