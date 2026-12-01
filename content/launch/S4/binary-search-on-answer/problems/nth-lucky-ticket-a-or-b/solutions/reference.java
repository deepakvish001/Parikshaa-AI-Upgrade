import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long n = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            long lc = a / gcd(a, b) * b;   // divide first: a * b could be 10^18 already
            long lo = 1, hi = n * Math.min(a, b), ans = hi;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                long c = mid / a + mid / b - mid / lc;   // lucky tickets from 1 to mid
                if (c >= n) {
                    ans = mid;   // viz: yes
                    hi = mid - 1;
                } else {
                    lo = mid + 1;   // viz: no
                }
            }
            out.append(ans).append('\n');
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
