import java.io.*;
import java.util.*;

public class Main {
    // gates[i] = {a, b, c} of checkpoint i + 1. An event is {1, i, a, b, c} or {2, l, r, x, 0}.
    // Return {last pass, stops} for every event of type 2.
    static List<int[]> passTrips(int n, int k, int[][] gates, int[][] events) {
        // TODO: your code here
        return new ArrayList<>();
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
