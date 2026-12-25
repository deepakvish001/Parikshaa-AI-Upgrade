import java.io.*;
import java.util.*;

public class Main {
    // Return the squares as {row, column}, or an empty array when it cannot be done.
    static int[][] rangoliShape(int k, int p) {
        int half = p / 2;
        if (p % 2 == 1 || half > k + 1) return new int[0][];
        int rows = 1;
        while (rows < half && (long) rows * (half - rows) < k) rows++;
        if (rows >= half) return new int[0][];
        int cols = half - rows;
        int[][] cells = new int[k][];
        int size = 0;
        for (int c = 1; c <= cols; c++) cells[size++] = new int[] {1, c};
        for (int r = 2; r <= rows; r++) cells[size++] = new int[] {r, 1};
        int r = 2, c = 2;
        while (size < k) {
            cells[size++] = new int[] {r, c};  // viz: pour
            c++;
            if (c > cols) {
                r++;
                c = 2;
            }
        }
        return cells;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int p = in.nextInt();
        int[][] cells = rangoliShape(k, p);
        if (cells.length == 0) {
            System.out.println("NO");
            return;
        }
        StringBuilder sb = new StringBuilder("YES\n");
        for (int[] cell : cells) sb.append(cell[0]).append(' ').append(cell[1]).append('\n');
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
