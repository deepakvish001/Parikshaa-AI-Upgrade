import java.io.*;
import java.util.*;

public class Main {

    // cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
    // corridors: {a, b, w}. limits: {a, b, d}, meaning level a - level b <= d. Return the smallest cost, or -1.
    static long quietestPlan(int n, int k, int[][] cost, int[][] corridors, int[][] limits) {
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
