import java.io.*;
import java.util.*;

public class Main {
    // pairs holds parcel numbers from 1.
    static int fewestTrips(long cap, long[] weight, int[][] pairs) {
        int n = weight.length;
        int[] enemy = new int[n];
        for (int[] p : pairs) {
            enemy[p[0] - 1] |= 1 << (p[1] - 1);
            enemy[p[1] - 1] |= 1 << (p[0] - 1);
        }
        int size = 1 << n;
        boolean[] ok = new boolean[size];
        ok[0] = true;
        long[] load = new long[size];
        for (int mask = 1; mask < size; mask++) {
            int low = Integer.numberOfTrailingZeros(mask), rest = mask & (mask - 1);
            load[mask] = load[rest] + weight[low];
            ok[mask] = ok[rest] && load[mask] <= cap && (enemy[low] & rest) == 0;
        }
        int[] best = new int[size];
        for (int mask = 1; mask < size; mask++) {
            int low = mask & -mask, rest = mask ^ low, sub = rest, top = n;
            while (true) {
                if (ok[sub | low]) top = Math.min(top, best[rest ^ sub] + 1);
                if (sub == 0) break;
                sub = (sub - 1) & rest;
            }
            best[mask] = top;  // viz: set
        }
        return best[size - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long cap = in.nextLong();
        long[] weight = new long[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextLong();
        int[][] pairs = new int[m][2];
        for (int i = 0; i < m; i++) {
            pairs[i][0] = in.nextInt();
            pairs[i][1] = in.nextInt();
        }
        System.out.println(fewestTrips(cap, weight, pairs));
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
