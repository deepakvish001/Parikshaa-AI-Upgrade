import java.io.*;
import java.util.*;

public class Main {
    // Return an array cnt with m + 1 boxes, where cnt[c] is the number of votes for candidate c.
    // Box 0 is not used.
    static int[] countVotes(int[] votes, int m) {
        int[] cnt = new int[m + 1];
        // TODO: your code here
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) votes[i] = in.nextInt();
        int[] cnt = countVotes(votes, m);
        StringBuilder out = new StringBuilder();
        for (int c = 1; c <= m; c++) {
            if (c > 1) out.append(' ');
            out.append(cnt[c]);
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
