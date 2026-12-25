import java.io.*;
import java.util.*;

public class Main {

    // drivers[1..n], roads[i] = {a, b}, closed = road numbers (1-based) in flood order, queries[i] = {u, k}.
    static int[] lastSafe(int n, int[] drivers, int[][] roads, int[] closed, int[][] queries) {
        // TODO: your code here
        int[] none = new int[queries.length];
        java.util.Arrays.fill(none, -1);
        return none;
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
