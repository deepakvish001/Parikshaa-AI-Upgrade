import java.io.*;
import java.util.*;

public class Main {
    // True if n is prime. Divisors come in pairs, so we only try i while i * i <= n.
    // i is long, so i * i never overflows.
    static boolean isPrime(long n) {
        if (n < 2) {
            return false;  // viz: small
        }
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false;  // viz: divisor
            }
        }
        return true;  // viz: prime
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            String answer = isPrime(n) ? "YES" : "NO";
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
