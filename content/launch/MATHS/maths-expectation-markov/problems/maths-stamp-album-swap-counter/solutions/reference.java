import java.io.*;
import java.util.*;

public class Main {
    // n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
    static long expectedPackets(int n, int d, int h, int r) {
        final long MOD = 998244353;
        if (h + r / d >= n) return 0;
        long inv = 1, base = n, e = MOD - 2;
        while (e > 0) {
            if ((e & 1) == 1) inv = inv * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        long[] nxt = new long[0];
        for (int i = n - 1; i >= h; i--) {
            int size = d * (n - i);
            long[] cur = new long[size + 1];
            long spare = i * inv % MOD, fresh = (n - i) * inv % MOD;
            for (int j = size - 1; j >= 0; j--) {
                long after = j < nxt.length ? nxt[j] : 0;
                cur[j] = (1 + spare * cur[j + 1] + fresh * after) % MOD;
            }
            nxt = cur;  // viz: row
        }
        return nxt[r];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int h = in.nextInt();
        int r = in.nextInt();
        System.out.println(expectedPackets(n, d, h, r));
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
