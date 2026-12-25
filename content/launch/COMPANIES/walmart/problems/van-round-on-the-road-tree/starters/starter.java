import java.io.*;
import java.util.*;

public class Main {
    // your own helpers can go here
    // parent[i], length[i] describe the road of village i (i >= 2). Day j starts at start[j] and visits stops[j].
    static long[] deliveryRoutes(int n, int[] parent, int[] length, int[] start, int[][] stops) {
        // TODO: your code here
        return new long[start.length];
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
