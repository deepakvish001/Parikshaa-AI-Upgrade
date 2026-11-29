import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no "n < 2" check. For n = 1 the loop never runs, so isPrime(1)
    // says true and the answer for 1 comes out as 1 instead of 2.
    static boolean isPrime(long n) {
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    static long nearestPrime(long n) {
        if (isPrime(n)) return n;
        for (long d = 1;; d++) {
            if (isPrime(n - d)) return n - d;
            if (isPrime(n + d)) return n + d;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            out.append(nearestPrime(n)).append('\n');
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
