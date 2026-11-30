import java.io.*;
import java.util.*;

public class Main {
    // Return the number of '#' cells in the whole grid g.
    static int countHash(char[][] g) {
        int total = 0;
        // TODO: your code here
        return total;
    }

    // Return the row (counting from 1) with the most '#' cells; on a tie, the first such row.
    static int bestRow(char[][] g) {
        int best = 0;
        // TODO: your code here
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        System.out.println(countHash(g) + " " + bestRow(g));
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
