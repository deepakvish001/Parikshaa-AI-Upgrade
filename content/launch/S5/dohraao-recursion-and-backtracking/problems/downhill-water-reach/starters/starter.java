import java.io.*;
import java.util.*;

public class Main {
    static int n;

    // Tanks are 1..n; parent[v] is the tank above v in the pipe tree, 0 for the main tank.
    // Return {the largest reach, the sum of all reaches}. The sum can pass 2^31: long.
    // The tree can be 10^5 tanks deep.
    static long[] waterReach(int[] parent) {
        // TODO: your code here
        return new long[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
        n = in.nextInt();
        int[] parent = new int[n + 1];
        for (int v = 1; v <= n; v++) parent[v] = in.nextInt();
        long[] ans = waterReach(parent);
        System.out.println(ans[0] + " " + ans[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
