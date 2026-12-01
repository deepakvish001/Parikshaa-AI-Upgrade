import java.io.*;
import java.util.*;

public class Main {
    // Request i arrives at minute arrive[i] and needs need[i] minutes of work.
    // The clerk may pause a request at any moment and switch to another one.
    // Return the smallest possible sum of the finishing minutes of all requests.
    static long smallestTotal(long[] arrive, long[] need) {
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
