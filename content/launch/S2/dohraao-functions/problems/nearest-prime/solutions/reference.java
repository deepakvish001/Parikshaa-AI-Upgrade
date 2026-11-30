import java.io.*;
import java.util.*;

public class Main {
    // 0, 1 and negative numbers are not prime. 2 is the only even prime.
    // After that only odd i can divide an odd n, and we stop when i * i > n.
    static boolean isPrime(long n) {
        if (n < 2) return false;
        if (n % 2 == 0) return n == 2;
        for (long i = 3; i * i <= n; i += 2) {
            if (n % i == 0) return false;
        }
        return true;
    }

    // If n is prime, n is the answer. Otherwise grow the distance d = 1, 2, ...
    // and at each d look below first, then above: the first prime we meet is
    // the closest, and on a tie the smaller one wins.
    static long nearestPrime(long n) {
        boolean found = isPrime(n);  // viz: self
        if (found) return n;
        for (long d = 1;; d++) {
            boolean below = isPrime(n - d);  // viz: below
            if (below) return n - d;
            boolean above = isPrime(n + d);  // viz: above
            if (above) return n + d;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = nearestPrime(n);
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
