import java.io.*;
import java.util.*;

public class Main {

    // cost[i][j] is island i at level j + 1; each rule is {t, u, v, w}. Return the total or -1.
    static long leastTrouble(int n, int K, int[][] cost, int[][] rules) {
        // TODO: your code here
        return -1;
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
