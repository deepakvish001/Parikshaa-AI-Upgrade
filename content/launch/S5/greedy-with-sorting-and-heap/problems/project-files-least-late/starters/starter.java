import java.io.*;
import java.util.*;

public class Main {
    // File i takes hours[i] hours and is due at hour due[i]. One file at a time, from hour 0.
    // Return the smallest possible value of the largest lateness, where lateness = max(0, finish - due).
    static long leastLateness(long[] hours, long[] due) {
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
