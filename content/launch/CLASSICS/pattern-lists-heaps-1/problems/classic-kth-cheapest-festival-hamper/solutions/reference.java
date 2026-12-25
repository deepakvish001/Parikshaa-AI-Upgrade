import java.io.*;
import java.util.*;

public class Main {
    // prices: r sorted rows of equal length. Return the k-th smallest total, one value from every row.
    static int kthHamper(int[][] prices, int k) {
        int[] totals = new int[] {0};
        for (int[] row : prices) {
            // {value, kept total, place in the row}
            PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
            for (int i = 0; i < totals.length; i++) heap.add(new int[] {totals[i] + row[0], i, 0});
            int[] merged = new int[(int) Math.min(k, (long) totals.length * row.length)];
            for (int size = 0; size < merged.length; size++) {
                int[] top = heap.poll();
                int i = top[1], j = top[2];
                merged[size] = top[0];  // viz: keep
                if (j + 1 < row.length) heap.add(new int[] {totals[i] + row[j + 1], i, j + 1});
            }
            totals = merged;
        }
        return totals[k - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int k = in.nextInt();
        int[][] prices = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) prices[i][j] = in.nextInt();
        System.out.println(kthHamper(prices, k));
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
