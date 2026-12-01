import java.io.*;
import java.util.*;

public class Main {
    // Return true if n is prime. Remember: 1 is not prime.
    static boolean isPrime(long n) {
        // TODO: your code here
        return false;
    }

    // Return how many numbers from l to r (both included) are prime. Use isPrime.
    static long countPrimes(long l, long r) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long l = in.nextLong(), r = in.nextLong();
        System.out.println(countPrimes(l, r));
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
