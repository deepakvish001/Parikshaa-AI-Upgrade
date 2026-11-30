import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read n, m, q, then the n rows of the hall map with in.next() ('.' free, '#' taken),
        // then q blocks r1 c1 r2 c2. Append the number of free seats of each block, one per line.
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}

// Reads tokens fast. You call in.next() for a word, in.nextInt() / in.nextLong() for a number.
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
