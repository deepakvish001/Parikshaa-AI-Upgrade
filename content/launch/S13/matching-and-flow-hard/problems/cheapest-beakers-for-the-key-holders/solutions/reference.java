import java.io.*;
import java.util.*;

public class Main {
    // keys[i] is a string of 0 and 1, need[i] is how many beakers chemist i needs. Return the fewest rupees.
    static long cheapestBeakers(long[] stock, long[] price, String[] keys, int[] need) {
        int m = stock.length;
        Integer[] order = new Integer[m];  // the most expensive cupboard is bit 0
        for (int j = 0; j < m; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> Long.compare(price[b], price[a]));
        long[] shortBy = new long[1 << m];
        long[] have = new long[1 << m];
        for (int c = 0; c < keys.length; c++) {
            int mask = 0;
            for (int i = 0; i < m; i++) if (keys[c].charAt(order[i]) == '1') mask |= 1 << i;
            shortBy[mask] += need[c];
        }
        for (int i = 0; i < m; i++) {
            for (int mask = 0; mask < (1 << m); mask++) {
                if ((mask >> i & 1) == 1) shortBy[mask] += shortBy[mask ^ (1 << i)];
            }
        }
        long best = 0, cost = 0;
        for (int i = 0; i < m; i++) {
            long before = best;
            for (int mask = 1 << i; mask < (2 << i); mask++) {
                have[mask] = have[mask ^ (1 << i)] + stock[order[i]];
                best = Math.max(best, shortBy[mask] - have[mask]);  // viz: check
            }
            cost += (best - before) * price[order[i]];
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        long[] stock = new long[m], price = new long[m];
        for (int j = 0; j < m; j++) stock[j] = in.nextLong();
        for (int j = 0; j < m; j++) price[j] = in.nextLong();
        String[] keys = new String[k];
        int[] need = new int[k];
        for (int i = 0; i < k; i++) {
            keys[i] = in.next();
            need[i] = in.nextInt();
        }
        System.out.println(cheapestBeakers(stock, price, keys, need));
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
