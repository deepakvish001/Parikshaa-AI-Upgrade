import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest whole fee per push that keeps the piggy bank at 0 or more after every
    // one of the n pushes (array starts with capacity c, grows f times when full).
    // n and c go up to 10^18: watch for overflow.
    static long fairFee(long n, long c, long f) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
