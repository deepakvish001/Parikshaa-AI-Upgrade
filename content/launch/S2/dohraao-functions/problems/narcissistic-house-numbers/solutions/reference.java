import java.io.*;
import java.util.*;

public class Main {
    // Drop the last digit until nothing is left. Zeros inside n count as digits too.
    static int countDigits(long n) {
        int count = 0;
        while (n > 0) {
            count++;
            n /= 10;
        }
        return count;
    }

    // Multiply base into result exp times. power(x, 0) = 1.
    static long power(long base, int exp) {
        long result = 1;
        for (int i = 0; i < exp; i++) result *= base;
        return result;
    }

    // Every digit raised to the number of digits, all added up.
    // The sum can pass 2^31 (999999999 gives about 3.5 * 10^9), so it is long.
    static long digitPowerSum(long n) {
        int k = countDigits(n);  // viz: count
        long total = 0;
        while (n > 0) {
            total += power(n % 10, k);
            n /= 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long s = digitPowerSum(n);  // viz: sum
            String verdict = (s == n) ? "YES" : "NO";
            out.append(verdict).append('\n');  // viz: print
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
