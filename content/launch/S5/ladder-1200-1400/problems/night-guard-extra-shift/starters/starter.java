import java.io.*;
import java.util.*;

public class Main {
    // shifts[i] = {a, b}: a guard covers minutes a .. b - 1. The night is minutes 0 .. T - 1.
    // One extra guard covers D minutes in a row, starting at a whole minute x with 0 <= x <= T - D.
    // Return the largest number of covered minutes.
    static long bestCover(long[][] shifts, long T, long D) {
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
