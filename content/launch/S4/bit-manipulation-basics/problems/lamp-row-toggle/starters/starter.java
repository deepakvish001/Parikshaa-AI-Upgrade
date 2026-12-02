import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in, StringBuilder out) throws IOException {
        // TODO: read x (a long) and q, then for each "set i", "clear i" or "flip i" change bit i
        // of x and append x and a newline.
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
