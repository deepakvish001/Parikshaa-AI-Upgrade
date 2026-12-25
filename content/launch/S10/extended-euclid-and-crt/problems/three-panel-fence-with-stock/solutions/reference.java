import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long modinv(long a, long m) {
        long r0 = a % m, r1 = m, s0 = 1, s1 = 0;
        while (r1 != 0) {
            long q = r0 / r1, t = r0 - q * r1;
            r0 = r1;
            r1 = t;
            t = s0 - q * s1;
            s0 = s1;
            s1 = t;
        }
        return (s0 % m + m) % m;
    }

    // Count x, y, z within stock with a*x + b*y + c*z == n.
    static long fenceWays(long n, long a, long b, long c, long topX, long topY, long topZ) {
        long g = gcdOf(a, b);
        long a1 = a / g, b1 = b / g;
        long inv = modinv(a1, b1);
        long total = 0;
        for (long z = 0; z <= Math.min(topZ, n / c); z++) {
            long rest = n - c * z;
            if (rest % g != 0) continue;
            rest /= g;
            long need = rest - b1 * topY;
            long lo = need > 0 ? (need + a1 - 1) / a1 : 0;  // viz: low
            long hi = Math.min(topX, rest / a1);
            long first = lo + Math.floorMod(rest % b1 * inv - lo, b1);
            if (first <= hi) {
                total += (hi - first) / b1 + 1;  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong(), a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long topX = in.nextLong(), topY = in.nextLong(), topZ = in.nextLong();
            System.out.println(fenceWays(n, a, b, c, topX, topY, topZ));  // viz: done
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
