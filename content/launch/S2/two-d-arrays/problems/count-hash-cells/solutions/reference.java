import java.io.*;
import java.util.*;

public class Main {
    // Every cell of every row: count the trees.
    static int countHash(char[][] g) {
        int total = 0;
        for (int r = 0; r < g.length; r++)
            for (int c = 0; c < g[r].length; c++)
                if (g[r][c] == '#') total++;
        return total;
    }

    // bestCount starts at -1, so row 0 always becomes the first best. Strict > keeps the first row on a tie.
    static int bestRow(char[][] g) {
        int best = 0;
        int bestCount = -1;
        for (int r = 0; r < g.length; r++) {
            int cnt = 0;
            for (int c = 0; c < g[r].length; c++)
                if (g[r][c] == '#') cnt++;
            if (cnt > bestCount) {  // viz: row
                bestCount = cnt;
                best = r;  // viz: best
            }
        }
        return best + 1;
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
