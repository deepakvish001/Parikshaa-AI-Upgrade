import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read n, r, k and the n problems "id rating solved". Append up to k unsolved problems
        // with a rating in [r + 100, r + 200], by rating then id, or "none".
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
