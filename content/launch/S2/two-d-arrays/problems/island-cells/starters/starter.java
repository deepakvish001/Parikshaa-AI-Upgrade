import java.io.*;
import java.util.*;

public class Main {
    // Up, down, left, right as (row change, column change).
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};

    // Return how many '#' cells have no '#' among their 4 neighbours (up, down, left, right).
    // Cells outside the map do not count as neighbours.
    static int countLone(char[][] g) {
        // TODO: your code here
        return 0;
    }

    // Return how many '#' cells are in the first or last row or the first or last column.
    static int countBorder(char[][] g) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        System.out.println(countLone(g) + " " + countBorder(g));
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
