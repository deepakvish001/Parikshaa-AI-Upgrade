import java.io.*;
import java.util.*;

public class Main {
    // Return the total minutes for a bundle of n sheets:
    // work(0) = 0, and work(n) = n + work(n / 2) + work(n / 3) + work(n / 6) for n >= 1.
    // The answer can pass 2^53, so it is long.
    static long work(long n) {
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
