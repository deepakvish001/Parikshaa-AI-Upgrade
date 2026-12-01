import java.io.*;
import java.util.*;

public class Main {
    // Job j (0-based) arrives at minute arrive[j] and needs dur[j] minutes on one of the machines 1..m.
    // Serve jobs by arrival minute (ties: smaller job number); a job takes the free machine with the
    // smallest number, or else waits for the machine that frees first (ties: smaller number).
    // Return {total waiting minutes, minute the last job ends, machine with the most jobs, smallest on ties}.
    static long[] runShop(int m, long[] arrive, long[] dur) {
        // TODO: your code here
        return new long[] {0, 0, 0};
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
