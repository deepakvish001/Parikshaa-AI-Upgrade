import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read t, then n and s for each test (s needs 64 bits). For each test print n
        // different ticket numbers from 1 to 10^9 with total s, or -1 if there are none.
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
