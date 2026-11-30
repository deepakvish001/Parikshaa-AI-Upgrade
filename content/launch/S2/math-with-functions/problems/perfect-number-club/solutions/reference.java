import java.io.*;
import java.util.*;

public class Main {
    // Sum of the divisors of n that are smaller than n.
    static long properDivisorSum(long n) {
        if (n == 1) return 0;
        long total = 1;  // every n > 1 has the divisor 1; n itself is never added
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                long partner = n / i;
                if (i == partner) {
                    total += i;  // viz: root
                } else {
                    total += i + partner;  // viz: pair
                }
            }
        }
        return total;
    }

    static String classify(long n) {
        long s = properDivisorSum(n);
        if (s == n) return "PERFECT";
        if (s > n) return "ABUNDANT";
        return "DEFICIENT";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            String answer = classify(n);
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
