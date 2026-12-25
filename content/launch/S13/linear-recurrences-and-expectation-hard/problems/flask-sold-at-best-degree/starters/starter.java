import java.io.*;
import java.util.*;

public class Main {

    // cost[i] is the gas at degree i (cost[0] is not used). Return one pair {X, Y} for each start.
    static long[][] bestPlans(long[] price, long[] cost, int[] starts) {
        // TODO: your code here
        return new long[0][];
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
