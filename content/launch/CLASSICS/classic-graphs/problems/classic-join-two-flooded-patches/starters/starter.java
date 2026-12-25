import java.io.*;
import java.util.*;

public class Main {
    static int[] around(int cell, int n, int m) {
        int r = cell / m, c = cell % m;
        return new int[] {r > 0 ? cell - m : -1, r < n - 1 ? cell + m : -1, c > 0 ? cell - 1 : -1, c < m - 1 ? cell + 1 : -1};
    }

    // grid has n strings of length m. Return the fewest cells to fill.
    static int minFill(int n, int m, String[] grid) {
        // TODO: your code here
        return 0;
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
