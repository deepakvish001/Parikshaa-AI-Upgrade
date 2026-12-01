import java.io.*;
import java.util.*;

public class Main {
    static char letter;  // set this to the crease at position p ('V' or 'M')

    // Return the number of V creases among the first p after n folds, and set letter.
    // Use recursion on n. p can be up to 2^60 - 1, so it is a long.
    static long crease(int n, long p) {
        // TODO: your code here
        letter = 'V';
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
