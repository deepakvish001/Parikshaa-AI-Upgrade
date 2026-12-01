import java.io.*;
import java.util.*;

public class Main {
    // h: the grid of levels, row by row (h[r * m + c], digits 0..9).
    // Return {spread, row, column}: the smallest max - min of any plot of a rows and b columns,
    // and the top-left corner of the first such plot in reading order (rows and columns from 1).
    static int[] flattestPlot(int[] h, int n, int m, int a, int b) {
        // TODO: your code here
        return new int[] {0, 0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
