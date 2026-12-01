import java.io.*;
import java.util.*;

public class Main {
    // Tara starts with `money` rupees. Stopping at stall i changes her money by gains[i].
    // She meets the stalls in order and her money must never drop below 0.
    // Return the largest number of stalls she can stop at.
    static int mostStops(long money, long[] gains) {
        // TODO: your code here
        return -1;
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
