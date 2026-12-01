import java.io.*;
import java.util.*;

public class Main {
    // Largest rectangle under bars of width 1. When a bar is popped, it is the lowest bar of its
    // best rectangle: the right edge is just before j, the left edge is just after the new top.
    static long largestInHistogram(int[] height, int[] st) {
        int m = height.length;
        int sp = -1;  // st[sp] is the top; heights rise from bottom to top
        long best = 0;
        for (int j = 0; j <= m; j++) {
            int cur = (j < m) ? height[j] : 0;  // j == m is a bar of height 0: it pops everything
            while (sp >= 0 && height[st[sp]] >= cur) {
                int top = st[sp--];
                int left = sp >= 0 ? st[sp] : -1;
                long area = (long) height[top] * (j - left - 1);  // viz: measure
                if (area > best) best = area;
            }
            st[++sp] = j;
        }
        return best;
    }

    static long largestFreeRectangle(String[] grid) {
        int m = grid[0].length();
        // height[c] = how many free tiles stand in an unbroken run in column c, ending at this row.
        int[] height = new int[m];
        int[] st = new int[m + 1];
        long best = 0;
        for (String row : grid) {
            for (int c = 0; c < m; c++) {
                if (row.charAt(c) == '.') height[c]++;
                else height[c] = 0;  // a blocked tile breaks the run
            }
            best = Math.max(best, largestInHistogram(height, st));
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] grid = new String[n];
        for (int i = 0; i < n; i++) grid[i] = in.next();
        System.out.println(largestFreeRectangle(grid));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
