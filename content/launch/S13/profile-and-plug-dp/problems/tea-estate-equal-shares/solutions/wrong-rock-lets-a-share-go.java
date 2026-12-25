import java.io.*;
import java.util.*;

public class Main {
    /** Our own hash map: a state to its best price, with open addressing. */
    static class Prices {
        static final int SIZE = 1 << 16;
        final long[] key = new long[SIZE], price = new long[SIZE];
        final int[] places = new int[SIZE];
        int used = 0;

        Prices() { Arrays.fill(key, -1); }

        void keep(long state, long p) {
            int at = (int) ((state * 0x9E3779B97F4A7C15L) >>> 48);
            while (key[at] != -1 && key[at] != state) at = (at + 1) & (SIZE - 1);
            if (key[at] == -1) {
                key[at] = state;
                price[at] = p;
                places[used++] = at;
            } else if (p < price[at]) price[at] = p;
        }

        void clear() {
            for (int i = 0; i < used; i++) key[places[i]] = -1;
            used = 0;
        }
    }

    static int[] label = new int[6], size = new int[6], row = new int[6], beds = new int[6], name = new int[10];

    // put a new cell of share x with s beds at column j; shares x and y become one
    static void put(Prices after, int m, int k, int j, int x, int y, int s, long price) {
        for (int c = 0; c < m; c++) {
            boolean mine = label[c] > 0 && (label[c] == x || label[c] == y);
            row[c] = c == j || mine ? x : label[c];
            beds[c] = c == j || mine ? s : size[c];
        }
        Arrays.fill(name, 0);
        int used = 0;
        long to = 0;
        for (int c = 0; c < m; c++) {
            if (row[c] == 0 || beds[c] == k) continue;
            if (name[row[c]] == 0) name[row[c]] = ++used;
            to |= (long) (name[row[c]] << 3 | beds[c]) << (6 * c);
        }
        after.keep(to, price);
    }

    // Return the smallest total price, or -1.
    static long fenceCost(int n, int m, int k, String[] estate, long[][] right, long[][] down) {
        // a state has 6 bits for each column: the label of its unfinished share and the size of that share
        Prices best = new Prices(), after = new Prices();
        best.keep(0, 0);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                long a = j > 0 && estate[i].charAt(j - 1) == '.' ? right[i][j - 1] : 0;
                long b = i > 0 && estate[i - 1].charAt(j) == '.' ? down[i - 1][j] : 0;
                after.clear();
                for (int q = 0; q < best.used; q++) {
                    long state = best.key[best.places[q]], price = best.price[best.places[q]];
                    for (int c = 0; c < m; c++) {
                        size[c] = (int) (state >> (6 * c) & 7);
                        label[c] = (int) (state >> (6 * c + 3) & 7);
                    }
                    int up = label[j], left = j > 0 ? label[j - 1] : 0;
                    boolean leaves = up > 0;
                    for (int c = 0; c < m; c++) if (c != j && label[c] == up) leaves = false;
                    if (estate[i].charAt(j) == '#') {
                        if (!leaves || size[j] + 1 == k) put(after, m, k, j, 0, 0, 0, price);
                        continue;
                    }
                    if (!leaves) put(after, m, k, j, 9, 9, 1, price + a + b);
                    if (up > 0 && up == left) {
                        if (size[j] < k) put(after, m, k, j, up, up, size[j] + 1, price);
                        continue;
                    }
                    if (up > 0 && size[j] < k) put(after, m, k, j, up, up, size[j] + 1, price + a);
                    if (left > 0 && !leaves && size[j - 1] < k) put(after, m, k, j, left, left, size[j - 1] + 1, price + b);
                    if (up > 0 && left > 0 && size[j] + size[j - 1] < k) put(after, m, k, j, up, left, size[j] + size[j - 1] + 1, price);
                }
                Prices t = best;
                best = after;  // viz: cell
                after = t;
            }
        }
        for (int q = 0; q < best.used; q++) if (best.key[best.places[q]] == 0) return best.price[best.places[q]];
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        String[] estate = new String[n];
        for (int i = 0; i < n; i++) estate[i] = in.next();
        long[][] right = new long[n][m - 1], down = new long[n - 1][m];
        for (long[] r : right) for (int j = 0; j < r.length; j++) r[j] = in.nextLong();
        for (long[] r : down) for (int j = 0; j < r.length; j++) r[j] = in.nextLong();
        System.out.println(fenceCost(n, m, k, estate, right, down));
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
