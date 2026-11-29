import java.io.*;
import java.util.*;

public class Main {
    static boolean isPrime(long n) {
        // 0 and 1 are not prime.
        if (n < 2) {
            return false;  // viz: small
        }
        // 2 is the only even prime.
        if (n % 2 == 0) {
            return n == 2;  // viz: even
        }
        // Try odd divisors while i * i <= n.
        for (long i = 3; i * i <= n; i += 2) {
            if (n % i == 0) {
                return false;  // viz: divisor
            }
        }
        return true;  // viz: prime
    }

    // If n is not prime, isPrime(n + 2) is never called.
    static boolean isTwinStart(long n) {
        return isPrime(n) && isPrime(n + 2);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            String answer = isTwinStart(n) ? "YES" : "NO";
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
