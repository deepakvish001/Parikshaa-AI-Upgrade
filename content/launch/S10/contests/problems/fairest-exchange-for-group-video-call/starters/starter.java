import java.io.*;
import java.util.*;

public class Main {

    // parent[i] and weight[i] describe the cable of exchange i (i >= 2). Return {host, delay} per call.
    static long[][] relaySpots(int[] parent, int[] weight, int[][] calls) {
        // TODO: your code here
        return new long[calls.length][2];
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
