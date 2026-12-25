import java.io.*;
import java.util.*;

public class Main {
    // Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
    static long[] bestHarvest(int n, int m, int[] parent, int[] toll, int[][] shares) {
        // TODO: your code here
        return new long[m];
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
