import java.io.*;
import java.util.*;

public class Main {
    // 0! = 1 and 1! = 1: the loop does not run, and result stays 1.
    static long factorial(int d) {
        long result = 1;
        for (int k = 2; k <= d; k++) result *= k;
        return result;
    }

    static long digitFactorialSum(long n) {
        long total = 0;
        while (n > 0) {
            int d = (int) (n % 10);
            total += factorial(d);  // viz: digit
            n /= 10;
        }
        return total;
    }

    // Compare with n itself, which this function still has unchanged.
    static boolean isStrong(long n) {
        return digitFactorialSum(n) == n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            String answer = isStrong(n) ? "YES" : "NO";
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
