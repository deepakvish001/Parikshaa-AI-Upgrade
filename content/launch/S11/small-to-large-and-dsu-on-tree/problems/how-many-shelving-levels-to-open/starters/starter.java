import java.io.*;
import java.util.*;

public class Main {
    // parent and value are 1-indexed; parent[1] is 0. Return {total, levels} for rooms 1..n.
    static long[][] openLevels(int n, int[] parent, int[] value) {
        // TODO: your code here
        return new long[n][2];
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
