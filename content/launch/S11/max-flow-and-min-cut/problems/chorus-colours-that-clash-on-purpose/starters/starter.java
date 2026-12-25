import java.io.*;
import java.util.*;

public class Main {
    // white and red are r x c, across is r x (c - 1), down is (r - 1) x c. Return the best total.
    static long mostApplause(int[][] white, int[][] red, int[][] across, int[][] down) {
        // TODO: your code here
        return 0;
    }

    static int[][] table(In in, int rows, int cols) throws IOException {
        int[][] t = new int[rows][cols];
        for (int[] row : t)
            for (int j = 0; j < cols; j++) row[j] = in.nextInt();
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
