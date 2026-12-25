import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // Return the number of displays of n beads, modulo MOD.
    static long countDisplays(int n, long s, long r) {
        long half = (MOD + 1) / 2;
        long hs = s * half % MOD, hr = r * half % MOD, both = (hs + hr) % MOD;
        long[] ways = new long[n + 5];  // ways[m + 4] is the answer for m beads
        ways[4] = 1;
        for (int m = 0; m < n; m++) {
            long f2 = (long) m * (m - 1) % MOD;
            long f3 = f2 * (m - 2) % MOD;
            long f4 = f3 * (m - 3) % MOD;
            long add = ((m + s) * ways[m + 4] + f2 * ways[m + 3] % MOD + f3 * both % MOD * ways[m + 1]) % MOD;
            long take = (f2 * ((m + MOD - 2 + hs) % MOD) % MOD * ways[m + 2] + f4 * hr % MOD * ways[m]) % MOD;
            ways[m + 5] = (add - take + MOD) % MOD;  // viz: next
        }
        return ways[n + 4];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long s = in.nextLong(), r = in.nextLong();
        System.out.println(countDisplays(n, s, r));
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
