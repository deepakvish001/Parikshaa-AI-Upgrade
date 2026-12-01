import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the digits of n.
    static long digitSum(long n) {
        // TODO: your code here
        return 0;
    }

    // Replace n by digitSum(n) until n has one digit, and count the rounds.
    // Then add "<digit> <rounds>" and a new line to out.
    static void solve(long n, StringBuilder out) {
        // TODO: your code here
        out.append("0 0").append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in.nextLong(), out);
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
