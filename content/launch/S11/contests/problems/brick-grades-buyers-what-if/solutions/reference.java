import java.io.*;
import java.util.*;

public class Main {
    // Buyer i is (mask[i], need[i]), question j is (g[j], v[j]). Return the answers.
    static long[] whatIf(int k, long[] stock, int[] mask, long[] need, int[] g, long[] v) {
        int size = 1 << k;
        long[] inside = new long[size];
        long[] have = new long[size];
        long total = 0;
        for (int i = 0; i < mask.length; i++) {
            inside[mask[i]] += need[i];
            total += need[i];
        }
        for (int b = 0; b < k; b++)
            for (int c = 0; c < size; c++)
                if ((c >> b & 1) == 1) {
                    inside[c] += inside[c ^ (1 << b)];
                    have[c] = have[c ^ (1 << b)] + stock[b];
                }
        long[] without = new long[k];
        long[] withIt = new long[k];
        java.util.Arrays.fill(without, Long.MAX_VALUE);
        java.util.Arrays.fill(withIt, Long.MAX_VALUE);
        for (int b = 0; b < k; b++) {
            for (int c = 0; c < size; c++) {
                long value = have[c] + total - inside[c];
                if ((c >> b & 1) == 1) withIt[b] = Math.min(withIt[b], value - stock[b]);
                else without[b] = Math.min(without[b], value);
            }  // viz: split
        }
        long[] out = new long[g.length];
        for (int j = 0; j < g.length; j++) out[j] = Math.min(without[g[j]], withIt[g[j]] + v[j]);  // viz: ask
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        long[] stock = new long[k];
        for (int b = 0; b < k; b++) stock[b] = in.nextLong();
        int[] mask = new int[n];
        long[] need = new long[n];
        for (int i = 0; i < n; i++) {
            mask[i] = in.nextInt();
            need[i] = in.nextLong();
        }
        int[] g = new int[q];
        long[] v = new long[q];
        for (int j = 0; j < q; j++) {
            g[j] = in.nextInt();
            v[j] = in.nextLong();
        }
        StringBuilder sb = new StringBuilder();
        for (long x : whatIf(k, stock, mask, need, g, v)) sb.append(x).append('\n');
        System.out.print(sb);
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
