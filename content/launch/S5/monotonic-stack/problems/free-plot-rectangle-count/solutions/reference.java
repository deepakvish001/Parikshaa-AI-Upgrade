import java.io.*;
import java.util.*;

public class Main {
    // h[c]: free cells going up from row r in column c. ends[c]: free rectangles whose bottom-right cell is (r, c).
    // With p = the nearest column left of c with h[p] < h[c] (or -1): ends[c] = h[c] * (c - p) + ends[p].
    // The total reaches about 8 * 10^10: long.
    static long countSites(String[] grid, int n, int m) {
        int[] h = new int[m], st = new int[m];
        long[] ends = new long[m];
        long total = 0;
        for (int r = 0; r < n; r++) {
            String row = grid[r];
            for (int c = 0; c < m; c++) h[c] = row.charAt(c) == '.' ? h[c] + 1 : 0;
            int top = 0;
            for (int c = 0; c < m; c++) {
                while (top > 0 && h[st[top - 1]] >= h[c]) top--;
                int p = top == 0 ? -1 : st[top - 1];
                ends[c] = (long) h[c] * (c - p) + (p >= 0 ? ends[p] : 0);  // viz: ends
                total += ends[c];
                st[top++] = c;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer tk = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(tk.nextToken()), m = Integer.parseInt(tk.nextToken());
        String[] grid = new String[n];
        for (int r = 0; r < n; r++) grid[r] = br.readLine().trim();
        System.out.println(countSites(grid, n, m));
    }
}
