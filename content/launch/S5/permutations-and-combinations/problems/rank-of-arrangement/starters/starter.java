import java.io.*;
import java.util.*;

public class Main {
    // word[from..] has different letters. Return the position (counting from 1) of
    // word[from..] in the dictionary-order list of all arrangements of its letters.
    // fact[m] = m! fits in a long for m <= 20, and so does the rank.
    static long rankOf(String word, int from, long[] fact) {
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
