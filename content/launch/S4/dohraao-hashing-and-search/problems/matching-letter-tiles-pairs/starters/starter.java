import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String t = in.next();
        String[] teamA = new String[n], teamB = new String[m];
        for (int i = 0; i < n; i++) teamA[i] = in.next();
        for (int j = 0; j < m; j++) teamB[j] = in.next();
        long ans = 0;
        // TODO: count the pairs (a from team A, b from team B) whose tiles together are exactly the tiles of t
        System.out.println(ans);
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
