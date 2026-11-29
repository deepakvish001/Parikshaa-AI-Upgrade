import java.io.*;
import java.util.*;

public class Main {
    // Add the last digit, then drop it, until no digits are left.
    // n can be up to 10^18, so it is a long. The sum is at most 162.
    static int digitSum(long n) {
        int total = 0;
        while (n > 0) {
            total += (int) (n % 10);
            n /= 10;
        }
        return total;
    }

    // 0 and 1 are not prime. Then try every d with d * d <= x.
    static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            int s = digitSum(n);         // viz: sum
            boolean lucky = isPrime(s);  // viz: check
            String verdict = lucky ? "LUCKY" : "PLAIN";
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
