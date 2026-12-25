import java.io.*;
import java.util.*;

public class Main {
    static final int M = 65536;


    // Room i has parent[i], years[i] and metal.charAt(i - 1); parent[0] = parent[1] = 0.
    static int[] balancedYears(int[] parent, int[] years, String metal, int[][] routes) {
        // TODO: your code here
        return new int[routes.length];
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
