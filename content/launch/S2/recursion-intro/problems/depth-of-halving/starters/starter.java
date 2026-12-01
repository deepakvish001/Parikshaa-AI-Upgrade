import java.io.*;
import java.util.*;

public class Main {
    static int deepest = 0;  // set this to the frame number of the deepest call (the first call is frame 1)

    // Return f(n): f(1) = 0, f(n) = 1 + f(n / 2) for even n, 1 + f(n - 1) for odd n > 1.
    // level is the number of this frame; call the next one with level + 1. n can be 10^18.
    static int steps(long n, int level) {
        // TODO: your code here
        return 0;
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
