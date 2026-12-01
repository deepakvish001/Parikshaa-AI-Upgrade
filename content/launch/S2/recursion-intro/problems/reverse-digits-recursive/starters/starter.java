import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder digits = new StringBuilder();  // the digits written so far for the current number

    // Append the digits of n to digits, last digit first, as text (keep every zero).
    // Use recursion (no loop). Base case: n < 10. Recursive case: last digit, then n / 10.
    // To append a digit d (0..9): digits.append((char) ('0' + d));
    static void writeReversed(long n) {
        // TODO: your code here
        return;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            digits.setLength(0);
            writeReversed(n);
            out.append(digits).append('\n');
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
