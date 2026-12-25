import java.io.*;
import java.util.*;

public class Main {
    // Return {first, last} for each level; positions start from 1.
    static int[][] dryPoles(int[] heights, int[] levels) {
        int n = heights.length, low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (heights[mid] < heights[mid + 1]) low = mid + 1;
            else high = mid;
        }
        int peak = low;
        int[][] result = new int[levels.length][2];
        for (int i = 0; i < levels.length; i++) {
            int w = levels[i];
            if (heights[peak] <= w) continue;
            low = 0;
            high = peak;
            while (low < high) {
                int mid = (low + high) / 2;
                if (heights[mid] > w) high = mid;  // viz: left1
                else low = mid + 1;  // viz: left2
            }
            int first = low;
            low = peak;
            high = n - 1;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                if (heights[mid] > w) low = mid;  // viz: right1
                else high = mid - 1;  // viz: right2
            }
            result[i][0] = first + 1;
            result[i][1] = low + 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] heights = new int[n];
        int[] levels = new int[q];
        for (int i = 0; i < n; i++) heights[i] = in.nextInt();
        for (int i = 0; i < q; i++) levels[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : dryPoles(heights, levels)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
