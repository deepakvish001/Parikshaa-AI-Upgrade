import java.io.*;
import java.util.*;

public class Main {

    // value[1..n]; each need is {u, w}: u needs w. Return the answers at places 1..n (place 0 is not used).
    static long[] forcedPlans(int n, int[] value, int[][] needs) {
        // TODO: your code here
        return new long[n + 1];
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
