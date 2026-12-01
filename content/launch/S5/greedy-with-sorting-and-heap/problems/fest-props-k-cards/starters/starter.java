import java.io.*;
import java.util.*;

public class Main {
    // Prop i costs full[i], or card[i] if one of the k discount cards is used on it
    // (at most one card per prop, each card once). Return the largest number of
    // different props that can be bought with at most `budget` rupees.
    static int mostProps(long[] full, long[] card, int k, long budget) {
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
