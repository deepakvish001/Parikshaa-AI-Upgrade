import java.io.*;
import java.util.*;

public class Main {
    // stock[j] costumes of kind j; groups[i] = {count, mask}. Return one answer per ask.
    static long[] moreHires(int m, long[] stock, int[][] groups, int[] asks) {
        int size = 1 << m;
        long[] have = new long[size], need = new long[size], spare = new long[size];
        for (int t = 1; t < size; t++) have[t] = have[t & (t - 1)] + stock[Integer.numberOfTrailingZeros(t)];
        for (int[] g : groups) need[g[1]] += g[0];
        for (int j = 0; j < m; j++)
            for (int t = 0; t < size; t++)
                if ((t >> j & 1) == 1) need[t] += need[t ^ (1 << j)];
        boolean ok = true;
        for (int t = 0; t < size; t++) {
            spare[t] = have[t] - need[t];  // viz: spare
            if (spare[t] < 0) ok = false;
        }
        long[] out = new long[asks.length];
        if (!ok) {
            Arrays.fill(out, -1);
            return out;
        }
        for (int j = 0; j < m; j++)
            for (int t = 0; t < size; t++)
                if ((t >> j & 1) == 0) spare[t] = Math.min(spare[t], spare[t | (1 << j)]);  // viz: low
        for (int i = 0; i < asks.length; i++) out[i] = spare[asks[i]];  // viz: out
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        long[] stock = new long[m];
        for (int i = 0; i < m; i++) stock[i] = in.nextLong();
        int[][] groups = new int[n][2];
        for (int[] g : groups) {
            g[0] = in.nextInt();
            g[1] = in.nextInt();
        }
        int[] asks = new int[q];
        for (int i = 0; i < q; i++) asks[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (long v : moreHires(m, stock, groups, asks)) text.append(v).append(' ');
        System.out.println(text.toString().trim());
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
