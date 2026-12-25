import java.io.*;
import java.util.*;

public class Main {
    // Count the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007.
    static long coursePlans(long N, int k) {
        final long mod = 1000000007L;
        long[][] choose = new long[90][90];
        for (int a = 0; a < 90; a++) {
            choose[a][0] = 1;
            for (int b = 1; b <= a; b++) choose[a][b] = (choose[a - 1][b - 1] + choose[a - 1][b]) % mod;
        }
        List<Integer> powers = new ArrayList<>();
        long rest = N;
        for (long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            int e = 0;
            while (rest % p == 0) {
                rest /= p;
                e++;
            }
            powers.add(e);
        }
        if (rest > 1) powers.add(1);
        long total = 0;
        for (int j = 1; j <= k; j++) {
            long withIdle = 1;
            for (int e : powers) withIdle = withIdle * choose[e + j - 1][e] % mod;  // viz: share
            long term = choose[k][j] * withIdle % mod;
            total = (total + ((k - j) % 2 == 0 ? term : mod - term)) % mod;  // viz: term
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long N = in.nextLong();
            int k = in.nextInt();
            System.out.println(coursePlans(N, k));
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
