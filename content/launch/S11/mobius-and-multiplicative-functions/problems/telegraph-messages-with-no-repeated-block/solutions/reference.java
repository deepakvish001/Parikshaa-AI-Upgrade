import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] mul(long[][] a, long[][] b) {
        long[][] c = new long[10][10];
        for (int i = 0; i < 10; i++)
            for (int j = 0; j < 10; j++)
                for (int k = 0; k < 10; k++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % MOD;
        return c;
    }

    static long freshMessages(int[] lengths, long T) {
        long[][][] powers = new long[41][][];
        long[][] step = new long[10][10];
        for (int len : lengths) step[0][len - 1]++;
        for (int i = 1; i < 10; i++) step[i][i - 1] = 1;
        powers[0] = step;
        for (int i = 1; (1L << i) <= T; i++) powers[i] = mul(powers[i - 1], powers[i - 1]);
        long[] ds = new long[4096];
        int[] sign = new int[4096];
        ds[0] = 1;
        sign[0] = 1;
        int size = 1;
        long rest = T;
        for (long p = 2; p <= rest; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            for (int i = 0; i < size; i++) {
                ds[size + i] = ds[i] * p;
                sign[size + i] = -sign[i];
            }
            size *= 2;
            while (rest % p == 0) rest /= p;
        }
        long total = 0;
        for (int q = 0; q < size; q++) {
            long t = T / ds[q];
            long[] state = new long[10];
            state[0] = 1;
            for (int bit = 0; t > 0; t >>= 1, bit++) {
                if ((t & 1) == 1) {  // viz: bit
                    long[] next = new long[10];
                    for (int i = 0; i < 10; i++)
                        for (int j = 0; j < 10; j++) next[i] = (next[i] + powers[bit][i][j] * state[j]) % MOD;
                    state = next;
                }
            }
            total = (total + sign[q] * state[0] + MOD) % MOD;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long T = in.nextLong();
        int[] lengths = new int[k];
        for (int i = 0; i < k; i++) lengths[i] = in.nextInt();
        System.out.println(freshMessages(lengths, T));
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
