import java.io.*;
import java.util.*;

public class Main {
    // Return n with its digits in the opposite order, for example 1230 -> 321.
    // The reverse can be bigger than an int can hold, so use long.
    static long reverseNumber(long n) {
        // TODO: your code here
        return 0;
    }

    // Return true if n reads the same both ways. Tip: use reverseNumber.
    static boolean isMirror(long n) {
        // TODO: your code here
        return false;
    }

    // One test case: read one pass number, print YES or NO.
    static void solve(In in, StringBuilder out) throws IOException {
        long n = in.nextLong();
        out.append(isMirror(n) ? "YES" : "NO").append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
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
