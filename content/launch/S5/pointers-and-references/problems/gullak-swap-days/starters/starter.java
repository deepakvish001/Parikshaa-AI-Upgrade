import java.io.*;
import java.util.*;

public class Main {
    // Swap the money in the two gullaks: g[0] is Aman's, g[1] is Bina's.
    // Java passes arguments by value, so the two amounts live together in one array (a holder).
    static void swapGullaks(long[] g) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.next(), in.nextInt() and in.nextLong().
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
