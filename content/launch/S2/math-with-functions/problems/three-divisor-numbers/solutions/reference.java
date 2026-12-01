import java.io.*;
import java.util.*;

public class Main {
    // 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    // A number has exactly 3 divisors only when it is p * p for a prime p
    // (its divisors are 1, p and p * p). So count the primes p with p * p <= n.
    static long countThreeDivisors(long n) {
        long count = 0;
        for (long p = 2; p * p <= n; p++) {
            if (isPrime(p)) {
                count++;  // viz: found
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = countThreeDivisors(n);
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
