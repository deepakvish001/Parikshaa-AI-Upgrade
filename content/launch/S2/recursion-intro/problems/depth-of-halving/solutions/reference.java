import java.io.*;
import java.util.*;

public class Main {
    static int deepest = 0;  // the frame number of the deepest call, set by the base case

    // level is the number of this frame on the stack: the first call is frame 1.
    static int steps(long n, int level) {
        // Base case: n is 1, no steps left. This is always the deepest frame of the chain.
        if (n == 1) {
            deepest = level;
            return 0;  // viz: base
        }
        // Leap of faith: the call on the next number returns its own steps. This step adds 1.
        int rest;
        if (n % 2 == 0) {
            rest = steps(n / 2, level + 1);  // viz: half
        } else {
            rest = steps(n - 1, level + 1);  // viz: minus
        }
        return 1 + rest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            deepest = 0;
            int f = steps(n, 1);
            out.append(f).append(' ').append(deepest).append('\n');
        }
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
