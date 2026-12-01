import java.io.*;
import java.util.*;

public class Main {
    // Max (wantMax) or min of every window of w values in seq[start], seq[start + step], ...
    // int[] deque of positions; values fall (max) or rise (min) from front to back.
    static int[] windowBest(int[] seq, int len, int step, int start, int w, boolean wantMax) {
        int[] dq = new int[len];
        int[] out = new int[len - w + 1];
        int head = 0, tail = 0;
        for (int i = 0; i < len; i++) {
            int x = seq[start + i * step];
            while (tail > head) {
                int y = seq[start + dq[tail - 1] * step];
                if (wantMax ? y <= x : y >= x) tail--;
                else break;
            }
            dq[tail++] = i;
            if (dq[head] <= i - w) head++;
            if (i >= w - 1) out[i - w + 1] = seq[start + dq[head] * step];
        }
        return out;
    }

    // The max of an a x b plot = the max over its a rows of (the max of b cells in that row).
    // Pass 1: window of b along every row. Pass 2: window of a down every column of pass 1.
    // Returns {spread, row, column} of the flattest plot, the first one in reading order on ties.
    static int[] flattestPlot(int[] h, int n, int m, int a, int b) {
        int cols = m - b + 1, rows = n - a + 1;
        int[] rmax = new int[n * cols], rmin = new int[n * cols];
        for (int r = 0; r < n; r++) {
            int[] mx = windowBest(h, m, 1, r * m, b, true);
            int[] mn = windowBest(h, m, 1, r * m, b, false);
            System.arraycopy(mx, 0, rmax, r * cols, cols);
            System.arraycopy(mn, 0, rmin, r * cols, cols);
        }
        int[] pmax = new int[rows * cols], pmin = new int[rows * cols];
        for (int c = 0; c < cols; c++) {
            int[] mx = windowBest(rmax, n, cols, c, a, true);
            int[] mn = windowBest(rmin, n, cols, c, a, false);
            for (int r = 0; r < rows; r++) {
                pmax[r * cols + c] = mx[r];
                pmin[r * cols + c] = mn[r];
            }
        }
        int best = -1, br = 0, bc = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                int top = pmax[r * cols + c];
                int low = pmin[r * cols + c];
                int spread = top - low;  // viz: plot
                if (best == -1 || spread < best) {
                    best = spread; br = r + 1; bc = c + 1;  // viz: better
                }
            }
        }
        return new int[] {best, br, bc};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] h = new int[n * m];
        for (int r = 0; r < n; r++) {
            String s = in.next();
            for (int c = 0; c < m; c++) h[r * m + c] = s.charAt(c) - '0';
        }
        int[] res = flattestPlot(h, n, m, a, b);
        System.out.println(res[0] + " " + res[1] + " " + res[2]);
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
