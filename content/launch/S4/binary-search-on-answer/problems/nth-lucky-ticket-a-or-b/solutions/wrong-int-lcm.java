import java.io.*;
import java.util.*;

// Wrong: a and b fit in int, so they are read as int, and lcm = a / g * b is an int product.
// For a = 99991 and b = 99989 the lcm is about 10^10, the product wraps around, and the count is off.
public class Main {
    static int gcd(int x, int y) {
        while (y != 0) {
            int t = x % y;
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
            long n = in.nextLong();
            int a = in.nextInt(), b = in.nextInt();
            long lc = a / gcd(a, b) * b;
            long lo = 1, hi = n * Math.min(a, b), ans = hi;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                long c = mid / a + mid / b - mid / lc;
                if (c >= n) {
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
