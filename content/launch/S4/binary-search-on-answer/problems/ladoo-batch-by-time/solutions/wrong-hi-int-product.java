import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads the fastest time and P as int and computes hi = fastest * P in int arithmetic.
    // The product (up to 10^18) wraps around before it is stored in the long, so hi is garbage:
    // often too small or negative, and the search never reaches the real answer.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int P = in.nextInt();
        long[] t = new long[n];
        int fastest = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            t[i] = x;
            fastest = Math.min(fastest, x);
        }
        long lo = 1, hi = fastest * P;
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long got = 0;
            for (long x : t) {
                got += mid / x;
                if (got >= P) break;
            }
            if (got >= P) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
