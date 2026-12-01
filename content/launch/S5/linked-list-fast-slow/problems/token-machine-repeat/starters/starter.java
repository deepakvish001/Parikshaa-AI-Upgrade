import java.io.*;
import java.util.*;

public class Main {
    // The machine's rule: the next token after x. Watch the size of x * x.
    static long nextToken(long x, long c, long m) {
        // TODO: your code here
        return 0;
    }

    // Return {the first press that shows an old token, the length of the loop}.
    // Use only a few variables, not a list or set of all tokens.
    static long[] repeatInfo(long x0, long c, long m) {
        // TODO: your code here
        return new long[] {0, 0};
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
