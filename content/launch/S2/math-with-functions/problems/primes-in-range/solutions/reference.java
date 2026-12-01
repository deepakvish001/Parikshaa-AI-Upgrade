import java.io.*;
import java.util.*;

public class Main {
    // True if n is prime. Checks divisors only while i * i <= n.
    static boolean isPrime(long n) {
        if (n < 2) return false;  // 1 is not prime
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    // Both ends are included: the loop goes up to r itself.
    static long countPrimes(long l, long r) {
        long count = 0;
        for (long k = l; k <= r; k++) {
            if (isPrime(k)) {
                count++;  // viz: found
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long l = in.nextLong(), r = in.nextLong();
        long answer = countPrimes(l, r);
        System.out.println(answer);  // viz: print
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
