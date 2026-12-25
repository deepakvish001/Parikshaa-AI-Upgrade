import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    static final long INV3 = 332748118L, INV6 = 166374059L;

    // 1 + 4 + 9 + ... + m * m
    static long squares(long m) {
        return m * (m + 1) / 2 % P * ((2 * m + 1) % P) % P * INV3 % P;
    }

    // the sum of b * d over b, d <= m with b + d > m
    static long pieces(long m) {
        long side = m * (m + 1) / 2 % P;
        long low = (m - 1) * m / 2 % P * ((m + 1) * (m + 2) / 2 % P) % P * INV6 % P;
        return (side * side + P - low) % P;
    }

    // Return the sum of the fineness of all pieces, modulo P.
    static long sumOfFineness(long n) {
        int size = (int) Math.min(n, (long) Math.pow(n, 2.0 / 3) + 1);
        int[] mu = new int[size + 1];
        Arrays.fill(mu, 1);
        boolean[] composite = new boolean[size + 1];
        for (int v = 2; v <= size; v++) {
            if (composite[v]) continue;
            for (int j = v; j <= size; j += v) {
                composite[j] = true;
                mu[j] = -mu[j];
            }
            for (long j = (long) v * v; j <= size; j += (long) v * v) mu[(int) j] = 0;
        }
        long[] small = new long[size + 1];  // small[i]: sum of mu(g) * g * g for g <= i
        for (int g = 1; g <= size; g++) {
            long square = (long) g * g % P;
            small[g] = (small[g - 1] + mu[g] * square + P) % P;
        }
        int far = (int) (n / size);
        long[] big = new long[far + 1];  // big[j]: the same sum up to n / j
        for (int j = far; j >= 1; j--) {
            long x = n / j, s = (long) Math.sqrt((double) x);
            while (s * s > x) s--;
            while ((s + 1) * (s + 1) <= x) s++;
            long value = (1 + squares(s) * small[(int) s]) % P;
            for (int b = 1; b <= s; b++) {
                if (mu[b] != 0) value -= mu[b] * ((long) b * b % P * squares(x / b) % P);
            }
            value %= P;
            for (long i = 2; i <= s; i++) {
                long rest = j * i <= far ? big[(int) (j * i)] : small[(int) (x / i)];
                value -= i * i % P * rest % P;
            }
            big[j] = (value % P + P) % P;
        }
        long total = 0, before = 0;
        for (long left = 1; left <= n; ) {
            long m = n / left, right = n / m;
            long upto = right <= size ? small[(int) right] : big[(int) m];
            total = (total + (upto - before + P) % P * pieces(m)) % P;  // viz: block
            before = upto;
            left = right + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(sumOfFineness(in.nextLong()));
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
