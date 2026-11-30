import java.io.*;
import java.util.*;

public class Main {
    // Add the last digit, then drop it, until no digits are left.
    // n is a long because a ticket can be up to 10^18.
    static int digitSum(long n) {
        int total = 0;
        while (n > 0) {
            total += n % 10;
            n /= 10;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int sa = digitSum(a);
            int sb = digitSum(b);  // viz: sums
            String verdict;
            if (sa > sb) verdict = "FIRST";
            else if (sa < sb) verdict = "SECOND";
            else verdict = "EQUAL";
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
