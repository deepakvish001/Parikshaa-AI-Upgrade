import java.io.*;
import java.util.*;

public class Main {
    static long testRounds(long n, long c) {
        long pairs = n * (n - 1) / 2;  // viz: pairs
        if (pairs == 0) return 0;
        long atOnce = Math.min(c, n / 2);
        long rounds = (pairs + atOnce - 1) / atOnce;  // viz: rounds
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long c = in.nextLong();
            out.append(testRounds(n, c)).append('\n');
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
