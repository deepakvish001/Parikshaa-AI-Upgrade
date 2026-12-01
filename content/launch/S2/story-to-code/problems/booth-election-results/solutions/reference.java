import java.io.*;
import java.util.*;

public class Main {
    // Index of the biggest value. We move only on a strictly bigger value,
    // so on a tie the smaller index stays the leader.
    static int leaderOf(long[] a) {
        int best = 0;
        for (int j = 1; j < a.length; j++)
            if (a[j] > a[best]) best = j;
        return best;
    }

    // Add one booth: its votes go into the totals, and its leader wins one more booth.
    static void addBooth(long[] totals, int[] won, long[] row) {
        for (int j = 0; j < row.length; j++) totals[j] += row[j];
        int leader = leaderOf(row);
        won[leader]++;  // viz: booth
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
        int winner = leaderOf(totals);  // viz: winner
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
