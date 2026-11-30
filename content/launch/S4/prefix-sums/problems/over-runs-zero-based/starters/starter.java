import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Overs and queries are 0-based: over 0 is the first over.
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read n, q and the runs of overs 0..n-1; then for each query l r (both
        // included) append the total runs and a newline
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
