import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int DONE = 1 << 20;

    static long[][] times(long[][] a, long[][] b) {
        int size = b.length;
        long[][] c = new long[a.length][size];
        for (int i = 0; i < a.length; i++)
            for (int k = 0; k < size; k++)
                if (a[i][k] != 0)
                    for (int j = 0; j < size; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
        return c;
    }

    static int largest(int state) {
        int most = 0;
        for (; state > 0; state >>= 3) most = Math.max(most, state & 7);
        return most;
    }

    static void join(int[] all, int a, int b) {
        if (a > 0 && b > 0) for (int i = 0; i < all.length; i++) if (all[i] == b) all[i] = a;
    }

    // The state (3 bits a column) after a row with the chosen cells in mask, or -1. Not started: 0. Finished: DONE.
    static int step(int state, int mask, int m) {
        if (state == DONE) return mask == 0 ? DONE : -1;
        if (mask == 0) return state == 0 ? 0 : largest(state) == 1 ? DONE : -1;
        int[] all = new int[2 * m];  // the old row, then the new row
        for (int j = 0; j < m; j++) {
            all[j] = state >> (3 * j) & 7;
            all[m + j] = (mask >> j & 1) == 1 ? 10 + j : 0;
        }
        for (int j = 0; j < m; j++) {
            join(all, all[m + j], all[j]);
            if (j > 0) join(all, all[m + j], all[m + j - 1]);
        }
        int[] name = new int[20];
        int used = 0, after = 0;
        for (int j = 0; j < m; j++) {
            int x = all[m + j];
            if (x > 0 && name[x] == 0) name[x] = ++used;
            after |= name[x] << (3 * j);
        }
        boolean goesOn = state == 0;
        for (int j = 0; j < m; j++) if (all[j] > 0 && name[all[j]] > 0) goesOn = true;
        if (!goesOn) return -1;
        return after;
    }

    // Return the number of plots modulo 10^9 + 7.
    static int plotCount(long n, int m, int p, String[] pattern) {
        List<Integer> order = new ArrayList<>(List.of(0, DONE));
        List<int[]> to = new ArrayList<>();
        for (int s = 0; s < order.size(); s++) {
            int[] row = new int[1 << m];
            for (int mask = 0; mask < 1 << m; mask++) {
                int after = step(order.get(s), mask, m);
                if (after >= 0 && !order.contains(after)) order.add(after);
                row[mask] = after < 0 ? -1 : order.indexOf(after);
            }
            to.add(row);
        }
        int size = order.size();
        long[][][] rows = new long[p][][];
        for (int r = 0; r < p; r++) {
            int free = 0;
            long[][] matrix = new long[size][size];
            for (int j = 0; j < m; j++) if (pattern[r].charAt(j) == '.') free |= 1 << j;
            for (int s = 0; s < size; s++)
                for (int mask = 0; mask < 1 << m; mask++)
                    if ((mask & ~free) == 0 && to.get(s)[mask] >= 0) matrix[s][to.get(s)[mask]]++;
            rows[r] = matrix;  // viz: row
        }
        long[][] copy = rows[0], ways = new long[1][size];
        for (int r = 1; r < p; r++) copy = times(copy, rows[r]);
        ways[0][0] = 1;
        long copies = n / p;
        while (copies > 0) {
            if ((copies & 1) == 1) ways = times(ways, copy);
            copies >>= 1;  // viz: bit
            if (copies > 0) copy = times(copy, copy);
        }
        for (int r = 0; r < n % p; r++) ways = times(ways, rows[r]);
        long total = 0;
        for (int s = 1; s < size; s++) if (s == 1 || largest(order.get(s)) == 1) total += ways[0][s];
        return (int) (total % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int m = in.nextInt(), p = in.nextInt();
        String[] pattern = new String[p];
        for (int r = 0; r < p; r++) pattern[r] = in.next();
        System.out.println(plotCount(n, m, p, pattern));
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
