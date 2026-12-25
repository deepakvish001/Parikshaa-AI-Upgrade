import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    // Return the expected number of glowing stretches modulo 998244353.
    static long glowingStretches(int n, long k, int[] left, int[] right) {
        int[] ends = new int[n + 1];
        for (int j = 0; j < left.length; j++) {
            ends[left[j] - 1]++;
            ends[right[j]]++;
        }
        long share = power(left.length, MOD - 2);
        long total = 0;
        for (int gap = 0; gap <= n; gap++) {
            long same = power((1 - 2L * ends[gap] * share % MOD + MOD) % MOD, k);
            total = (total + 1 - same + MOD) % MOD;  // viz: gap
        }
        return total * power(4, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long k = in.nextLong();
        int[] left = new int[m];
        int[] right = new int[m];
        for (int j = 0; j < m; j++) {
            left[j] = in.nextInt();
            right[j] = in.nextInt();
        }
        System.out.println(glowingStretches(n, k, left, right));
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
