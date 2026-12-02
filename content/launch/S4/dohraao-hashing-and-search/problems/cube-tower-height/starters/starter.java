import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read q, then for each of the q numbers N (up to 10^18, use in.nextLong()) append the
        // largest k with 1^3 + 2^3 + ... + k^3 <= N, 1 per line.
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
