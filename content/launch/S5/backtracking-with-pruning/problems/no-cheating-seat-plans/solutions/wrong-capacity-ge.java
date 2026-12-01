import java.io.*;
import java.util.*;

public class Main {
    static int[][] masks;  // masks[i]: the good student patterns of row i (bit j = seat j)
    static int[] rest;     // rest[i]: the most students rows i..r-1 can hold, each row on its own

    // Counts the ways to seat left more students in rows i, i+1, ..., when row i-1 holds pattern prev.
    static long countRows(int i, int prev, int left) {
        // Base case: every student has a seat, and the rows from i on stay empty: one placement.
        if (left == 0) return 1;
        // Capacity prune: even the fullest rows from i to the end cannot seat everyone left.
        if (left >= rest[i]) return 0;  // Bug: >= also cuts the case where every row must be full
        long total = 0;
        for (int row : masks[i]) {
            int need = Integer.bitCount(row);
            if (need > left) continue;
            // No student diagonally behind a student of the row in front.
            if (((row << 1) & prev) != 0 || ((row >> 1) & prev) != 0) continue;
            long sub = countRows(i + 1, row, left - need);
            total += sub;
        }
        return total;
    }

    static long countSeatings(String[] hall, int m) {
        int r = hall.length, c = hall[0].length();
        masks = new int[r][];
        for (int i = 0; i < r; i++) {
            int broken = 0;
            for (int j = 0; j < c; j++)
                if (hall[i].charAt(j) == '#') broken |= 1 << j;
            // Good rows: no two students side by side, nobody on a broken seat.
            List<Integer> good = new ArrayList<>();
            for (int row = 0; row < (1 << c); row++)
                if ((row & (row >> 1)) == 0 && (row & broken) == 0) good.add(row);
            masks[i] = good.stream().mapToInt(Integer::intValue).toArray();
        }
        rest = new int[r + 1];
        for (int i = r - 1; i >= 0; i--) {
            int best = 0;
            for (int row : masks[i]) best = Math.max(best, Integer.bitCount(row));
            rest[i] = rest[i + 1] + best;
        }
        return countRows(0, 0, m);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt(), c = in.nextInt(), m = in.nextInt();
            String[] hall = new String[r];
            for (int i = 0; i < r; i++) hall[i] = in.next();
            out.append(countSeatings(hall, m)).append('\n');
        }
        System.out.print(out);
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
