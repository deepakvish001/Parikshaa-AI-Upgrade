import java.io.*;
import java.util.*;

public class Main {
    // a[v] for v = 1..n. An operation is {1, v, d, 0} or {2, u, v, x}.
    static List<Long> foragerLoads(int n, long c, long[] a, int[][] edges, long[][] ops) {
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
