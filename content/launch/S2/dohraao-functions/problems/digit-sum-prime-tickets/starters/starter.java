import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the digits of n. n can be up to 10^18.
    static int digitSum(long n) {
        // TODO: your code here
        return 0;
    }

    // Return true if x is prime. Remember: 0 and 1 are not prime.
    static boolean isPrime(int x) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            int s = digitSum(n);
            out.append(isPrime(s) ? "LUCKY" : "PLAIN").append('\n');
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
