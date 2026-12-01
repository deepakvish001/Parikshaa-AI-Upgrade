import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        while (y != 0) {
            long r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    // Slow idea: do every push and keep the largest running average total / i, compared exactly
    // with BigInteger. Correct, but n can be 10^18 pushes.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), c = in.nextLong(), f = in.nextLong();
            long cap = c, size = 0, total = 0, bestNum = 1, bestDen = 1;
            for (long i = 1; i <= n; i++) {
                long cost = 1;
                if (size == cap) {
                    cost += size;
                    cap = (cap > Long.MAX_VALUE / f) ? Long.MAX_VALUE : cap * f;
                }
                size++;
                total += cost;
                if (java.math.BigInteger.valueOf(total).multiply(java.math.BigInteger.valueOf(bestDen))
                        .compareTo(java.math.BigInteger.valueOf(bestNum).multiply(java.math.BigInteger.valueOf(i))) > 0) {
                    bestNum = total;
                    bestDen = i;
                }
            }
            long g = gcdOf(bestNum, bestDen);
            out.append(bestNum / g).append('/').append(bestDen / g).append('\n');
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
