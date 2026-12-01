import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the value of the expression s modulo 10^9 + 7, in 0..10^9 + 6.
    // Use two stacks: one for numbers, one for '(' and operators. Unary minus is its own operator.
    static long evaluate(String s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
