import java.io.*;
import java.util.*;

public class Main {
    // n players, the champion starts at seat p. Return her number of matches.
    static int matchesPlayed(long n, long p) {
        int played = 0;
        while (n > 1) {
            if (p != n || n % 2 == 0) played++;
            p = (p + 1) / 2;
            n = (n + 1) / 2;  // viz: round
        }
        return played;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long p = in.nextLong();
            out.append(matchesPlayed(n, p)).append('\n');
        }
        System.out.print(out);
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
