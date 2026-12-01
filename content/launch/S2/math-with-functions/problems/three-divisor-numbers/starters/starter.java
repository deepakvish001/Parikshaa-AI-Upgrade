import java.io.*;
import java.util.*;

public class Main {
    // Return true if n is prime, else false. Remember: 0 and 1 are not prime.
    static boolean isPrime(long n) {
        // TODO: your code here
        return false;
    }

    // Return how many numbers from 1 to n have exactly 3 divisors.
    static long countThreeDivisors(long n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(countThreeDivisors(n)).append('\n');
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
