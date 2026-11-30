import java.io.*;
import java.util.*;

public class Main {
    static int digitCount(long n) {
        // Base case: a number below 10 (0 included) has exactly one digit.
        if (n < 10) {
            return 1;  // viz: base
        }
        // Leap of faith: digitCount(n / 10) counts all digits but the last one.
        int rest = digitCount(n / 10);  // viz: back
        return rest + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            int answer = digitCount(n);
            out.append(answer).append('\n');  // viz: print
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
