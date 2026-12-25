import java.io.*;
import java.util.*;

public class Main {
    // Return the 1-based number of the closest strictly taller board for every board, or -1.
    static int[] closestTaller(int[] heights) {
        int n = heights.length;
        int[] left = new int[n], answer = new int[n], stack = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && heights[stack[top - 1]] <= heights[i]) top--;
            left[i] = top > 0 ? stack[top - 1] : -1;
            stack[top++] = i;  // viz: left
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && heights[stack[top - 1]] <= heights[i]) top--;
            int right = top > 0 ? stack[top - 1] : -1;
            if (left[i] >= 0 && (right < 0 || i - left[i] <= right - i)) answer[i] = left[i] + 1;
            else answer[i] = right >= 0 ? right + 1 : -1;
            stack[top++] = i;  // viz: right
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] heights = new int[n];
        for (int i = 0; i < n; i++) heights[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int board : closestTaller(heights)) out.append(board).append(' ');
        System.out.println(out.toString().trim());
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
