import java.io.*;
import java.util.*;

public class Main {
    // grid[r][c] is the token of a chair. Return the picked tokens.
    static List<Integer> prizeTokens(int[][] grid, int k) {
        List<Integer> picked = new ArrayList<>();
        int count = 0;
        int top = 0, bottom = grid.length - 1, left = 0, right = grid[0].length - 1;
        boolean anti = false;
        while (top <= bottom && left <= right) {
            List<int[]> ring = new ArrayList<>();
            for (int c = left; c <= right; c++) ring.add(new int[] {top, c});
            for (int r = top + 1; r <= bottom; r++) ring.add(new int[] {r, right});
            if (top < bottom && left < right) {
                for (int c = right - 1; c >= left; c--) ring.add(new int[] {bottom, c});
                for (int r = bottom - 1; r > top; r--) ring.add(new int[] {r, left});
                if (anti) Collections.reverse(ring.subList(1, ring.size()));
            }
            for (int[] cell : ring) {
                count++;
                if (count % k == 0) picked.add(grid[cell[0]][cell[1]]);  // viz: walk
            }
            top++;
            bottom--;
            left++;
            right--;
            anti = !anti;
        }
        return picked;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt(), k = in.nextInt();
        int[][] grid = new int[rows][cols];
        for (int[] row : grid)
            for (int c = 0; c < cols; c++) row[c] = in.nextInt();
        List<Integer> picked = prizeTokens(grid, k);
        StringBuilder out = new StringBuilder();
        for (int x : picked) out.append(out.length() > 0 ? " " : "").append(x);
        System.out.println(picked.isEmpty() ? "-1" : out.toString());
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
