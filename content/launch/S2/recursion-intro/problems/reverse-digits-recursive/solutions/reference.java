import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder digits = new StringBuilder();  // the digits written so far for the current number

    static void writeReversed(long n) {
        // Base case: one digit left. Write it, and the number is done.
        if (n < 10) {
            digits.append((char) ('0' + n));  // viz: base
            return;
        }
        // Write the last digit first, then trust writeReversed(n / 10) for the rest.
        digits.append((char) ('0' + n % 10));  // viz: last
        writeReversed(n / 10);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            digits.setLength(0);
            writeReversed(n);
            out.append(digits).append('\n');  // viz: print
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
