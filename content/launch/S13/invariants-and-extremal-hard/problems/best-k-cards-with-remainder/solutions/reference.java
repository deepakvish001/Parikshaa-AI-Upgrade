import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = (long) 1e18;

    // table[c][r]: the least cost of c items whose remainders add to r; items: {remainder, cost}
    static long[][] swapTable(List<long[]> items, int m) {
        long[][] table = new long[m][m];
        for (long[] row : table) Arrays.fill(row, NONE);
        table[0][0] = 0;
        for (long[] item : items) {
            int residue = (int) item[0];
            for (int c = m - 1; c > 0; c--) {
                for (int r = 0; r < m; r++) {
                    long before = table[c - 1][r >= residue ? r - residue : r - residue + m];
                    if (before < NONE && before + item[1] < table[c][r]) table[c][r] = before + item[1];
                }
            }
        }
        return table;
    }

    // Return the largest total of exactly k cards with the remainder r, or null.
    static Long bestTotal(int[] cards, int k, int m, int r) {
        int n = cards.length;
        Integer[] a = new Integer[n];
        for (int i = 0; i < n; i++) a[i] = cards[i];
        Arrays.sort(a, Collections.reverseOrder());
        long total = 0;
        List<long[]> inside = new ArrayList<>(), outside = new ArrayList<>();
        int[] keptIn = new int[m], keptOut = new int[m];
        for (int i = k - 1; i >= 0; i--) {
            total += a[i];
            int rest = Math.floorMod(a[i], m);
            if (keptIn[rest] < m - 1) {
                keptIn[rest]++;
                inside.add(new long[] {rest, a[i]});  // viz: keep
            }
        }
        for (int i = k; i < n; i++) {
            int rest = Math.floorMod(a[i], m);
            if (keptOut[rest] < m - 1) {
                keptOut[rest]++;
                outside.add(new long[] {rest, -(long) a[i]});
            }
        }
        long[][] out = swapTable(inside, m), into = swapTable(outside, m);
        long best = NONE;
        for (int c = 0; c < m; c++) {
            for (int x = 0; x < m; x++) {
                int back = (int) Math.floorMod(r - total + x, (long) m);
                if (out[c][x] < NONE && into[c][back] < NONE) best = Math.min(best, out[c][x] + into[c][back]);
            }
        }
        return best == NONE ? null : total - best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        Long total = bestTotal(a, k, m, r);
        System.out.println(total == null ? "IMPOSSIBLE" : total.toString());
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
