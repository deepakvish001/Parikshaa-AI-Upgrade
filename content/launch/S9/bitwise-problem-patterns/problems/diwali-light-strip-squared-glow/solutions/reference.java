import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the colour code of bulb i + 1. Return the total glow modulo 1000000007.
    static long glowBill(int n, int[] a) {
        final long MOD = 1000000007L;
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];  // viz: col
        long total = 0;
        for (int i = 0; i < 30; i++) {
            for (int j = i; j < 30; j++) {
                long[] c = new long[4];
                for (int p : prefix) c[((p >> i) & 1) | (((p >> j) & 1) << 1)]++;
                long pairs = (c[0] * c[3] + c[1] * c[2]) % MOD;  // viz: count
                long weight = (1L << (i + j)) % MOD;
                if (i == j) total = (total + pairs * weight) % MOD;
                else total = (total + 2 * pairs % MOD * weight) % MOD;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(glowBill(n, a));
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
