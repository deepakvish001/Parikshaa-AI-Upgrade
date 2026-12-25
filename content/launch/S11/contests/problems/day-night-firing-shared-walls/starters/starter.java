import java.io.*;
import java.util.*;

public class Main {
    // your helper for the network

    // Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1).
    static long cheapestPlan(int R, int C, int[] day, int[] night, int[] right, int[] down, int[] corner) {
        // TODO: your code here
        return 0;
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
