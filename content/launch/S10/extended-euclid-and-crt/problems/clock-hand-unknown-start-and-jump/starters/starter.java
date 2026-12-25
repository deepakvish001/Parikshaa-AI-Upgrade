import java.io.*;
import java.util.*;

public class Main {

    // after k[i] ticks the hand is on v[i]. Return {number of pairs (s, a), smallest s} or {0, -1}.
    static long[] settings(long m, long[] k, long[] v) {
        // TODO: your code here
        return new long[] {0, -1};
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
