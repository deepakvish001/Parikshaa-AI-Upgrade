import java.io.*;
import java.util.*;

public class Main {
    // Return how many digits n has. n is at least 1.
    static int countDigits(long n) {
        // TODO: your code here
        return 0;
    }

    // Return base raised to exp, with a loop. power(x, 0) is 1.
    static long power(long base, int exp) {
        // TODO: your code here
        return 1;
    }

    // Return the sum of every digit of n raised to countDigits(n).
    // The sum can pass 2^31, so keep it in a long.
    static long digitPowerSum(long n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(digitPowerSum(n) == n ? "YES" : "NO").append('\n');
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
