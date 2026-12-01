import java.io.*;
import java.util.*;

public class Main {
    // Return, for every student i, how many students to the right i can see.
    // i sees j (j > i) if everybody standing between them is strictly shorter than both.
    // Use a stack of indices, going from right to left.
    static int[] countVisible(int[] h) {
        // TODO: your code here
        return new int[h.length];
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
