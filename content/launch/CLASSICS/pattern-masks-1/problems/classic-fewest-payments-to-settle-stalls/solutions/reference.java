import java.io.*;
import java.util.*;

public class Main {
    // records holds {a, b, x}: shop a paid x for shop b. Return the fewest payments.
    static int fewestPayments(int n, int[][] records) {
        long[] balance = new long[n + 1];
        for (int[] r : records) {
            balance[r[0]] += r[2];
            balance[r[1]] -= r[2];
        }
        long[] openShops = new long[n];
        int k = 0;
        for (long v : balance)
            if (v != 0) openShops[k++] = v;
        long[] total = new long[1 << k];
        int[] groups = new int[1 << k];
        for (int mask = 1; mask < (1 << k); mask++) {
            total[mask] = total[mask & (mask - 1)] + openShops[Integer.numberOfTrailingZeros(mask)];
            int top = 0;
            for (int rest = mask; rest != 0; rest &= rest - 1) top = Math.max(top, groups[mask ^ (rest & -rest)]);
            groups[mask] = top + (total[mask] == 0 ? 1 : 0);  // viz: mask
        }
        return k - groups[(1 << k) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] records = new int[m][3];
        for (int[] r : records)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(fewestPayments(n, records));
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
