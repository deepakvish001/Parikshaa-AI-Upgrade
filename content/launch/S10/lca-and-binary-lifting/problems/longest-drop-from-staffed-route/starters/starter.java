import java.io.*;
import java.util.*;

public class Main {
    static final int LOG = 15;

    // parent[i], length[i] belong to the line above pole i (i = 2..n). Return one number per plan.
    static long[] longestReach(int n, int[] parent, int[] length, int[] a, int[] b) {
        // TODO: your code here
        return new long[a.length];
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
