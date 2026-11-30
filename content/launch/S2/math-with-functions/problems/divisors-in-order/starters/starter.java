import java.io.*;
import java.util.*;

public class Main {
    static StringBuilder out = new StringBuilder();

    // Append every divisor of n to out in increasing order on one line, then '\n'.
    // Loop 1: i goes up while i * i <= n. Loop 2: i comes back down and adds n / i.
    static void printDivisors(long n) {
        // TODO: your code here
        out.append(0).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong();
            printDivisors(n);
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
