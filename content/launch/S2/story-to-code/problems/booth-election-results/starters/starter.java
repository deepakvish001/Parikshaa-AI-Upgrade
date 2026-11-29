import java.io.*;
import java.util.*;

public class Main {
    // Return the index of the biggest value in a. On a tie, the smaller index wins.
    static int leaderOf(long[] a) {
        // TODO: your code here
        return 0;
    }

    // Add one booth: add row[j] to totals[j] for every candidate j,
    // and give one more booth to the leader of row (use leaderOf).
    static void addBooth(long[] totals, int[] won, long[] row) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int b = in.nextInt(), m = in.nextInt();
        long[] totals = new long[m], row = new long[m];
        int[] won = new int[m];
        for (int i = 0; i < b; i++) {
            for (int j = 0; j < m; j++) row[j] = in.nextLong();
            addBooth(totals, won, row);
        }
        int winner = leaderOf(totals);
        StringBuilder out = new StringBuilder();
        out.append(winner + 1).append('\n');
        for (int j = 0; j < m; j++) {
            if (j > 0) out.append(' ');
            out.append(won[j]);
        }
        System.out.println(out);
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
