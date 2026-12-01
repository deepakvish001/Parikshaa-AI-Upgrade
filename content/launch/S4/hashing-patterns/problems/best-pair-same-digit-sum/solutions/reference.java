import java.io.*;
import java.util.*;

public class Main {
    static int digitSum(long x) {
        int s = 0;
        while (x > 0) {
            s += x % 10;
            x /= 10;
        }
        return s;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Long> best = new HashMap<>();   // digit sum -> largest value so far
        long ans = -1;   // a pair can reach 4 * 10^9: needs 64 bits
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            int s = digitSum(x);
            // Check first: the best earlier coupon with the same digit sum is the best partner.
            Long b = best.get(s);
            if (b != null) {
                ans = Math.max(ans, b + x);   // viz: check
            }
            // Then keep x if it is the largest of its digit sum so far.
            best.put(s, b == null ? x : Math.max(b, x));   // viz: keep
        }
        System.out.println(ans);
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
