import java.io.*;
import java.util.*;

public class Main {
    // Return d! = 1 * 2 * ... * d. Remember: 0! is 1.
    static long factorial(int d) {
        // TODO: your code here
        return 0;
    }

    // Return the sum of factorial(digit) over every digit of n.
    static long digitFactorialSum(long n) {
        // TODO: your code here
        return 0;
    }

    // Return true if digitFactorialSum(n) equals n.
    static boolean isStrong(long n) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(isStrong(n) ? "YES" : "NO").append('\n');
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
