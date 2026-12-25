import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and num[i] are for sections 1..n (index 0 unused). Return {d, k} for each of 1..n.
    static int[][] closestPairs(int n, int[] parent, int[] num) {
        // TODO: your code here
        return new int[n][2];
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
