import java.io.*;
import java.util.*;

public class Main {
    // w[i] is the record of tower i + 1; test j costs price[j] and covers the towers in list[j].
    static long cheapestSearch(long[] w, long[] price, int[][] list) {
        int n = w.length, size = 1 << n, m = price.length;
        int[] listed = new int[m];
        for (int j = 0; j < m; j++)
            for (int t : list[j]) listed[j] |= 1 << (t - 1);
        final long huge = 1000000000000000000L;
        long[] weight = new long[size];
        long[] best = new long[size];
        Arrays.fill(best, huge);
        for (int mask = 1; mask < size; mask++) {
            weight[mask] = weight[mask & (mask - 1)] + w[Integer.numberOfTrailingZeros(mask)];
            if ((mask & (mask - 1)) == 0) {
                best[mask] = 0;
                continue;
            }
            long value = huge;
            for (int j = 0; j < m; j++) {
                int yes = mask & listed[j];
                if (yes == 0 || yes == mask) continue;
                long total = price[j] * weight[mask] + best[yes] + best[mask ^ yes];  // viz: split
                value = Math.min(value, total);
            }
            best[mask] = value;
        }
        return best[size - 1] < huge ? best[size - 1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] price = new long[m];
        int[][] list = new int[m][];
        for (int j = 0; j < m; j++) {
            price[j] = in.nextLong();
            list[j] = new int[in.nextInt()];
            for (int i = 0; i < list[j].length; i++) list[j][i] = in.nextInt();
        }
        System.out.println(cheapestSearch(w, price, list));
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
