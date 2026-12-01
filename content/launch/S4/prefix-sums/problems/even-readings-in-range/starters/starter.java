import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Hours are 1-based; readings can be negative.
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read n, q and the n readings; then for each query l r append how many
        // readings of hours l..r (both included) are even, and a newline
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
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
