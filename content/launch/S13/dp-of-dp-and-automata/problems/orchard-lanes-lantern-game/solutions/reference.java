import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long power(long base, long exponent) {
        long result = 1;
        for (base %= MOD; exponent > 0; exponent >>= 1) {
            if ((exponent & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
        }
        return result;
    }

    // types[i] is the list of jumps of type i.
    static int firstWins(int n, long r, int[][] types) {
        // state: the numbers of the next stones in base 5, the nearest one in the lowest digit
        final int size = 625;
        final int[] shift = {0, 1, 5, 25, 125};
        long[] cnt = new long[size];
        cnt[0] = 1;
        long[] front = new long[8];
        for (int behind = 0; behind < n; behind++) {
            long[] after = new long[size];
            Arrays.fill(front, 0);
            for (int state = 0; state < size; state++) {
                if (cnt[state] == 0) continue;
                for (int[] jumps : types) {
                    int reached = 0;
                    for (int j : jumps) {
                        if (j <= behind) reached |= 1 << (state / shift[j] % 5);
                    }
                    int g = 0;
                    while ((reached >> g & 1) == 1) g++;
                    int to = (state * 5 + g) % size;
                    after[to] = (after[to] + cnt[state]) % MOD;
                    front[g] = (front[g] + cnt[state]) % MOD;
                }
            }
            cnt = after;  // viz: stone
        }
        long everything = 0, zero = 0;
        for (int x = 0; x < 8; x++) {
            long value = 0;
            for (int g = 0; g < 8; g++) value += Integer.bitCount(g & x) % 2 == 1 ? MOD - front[g] : front[g];
            long lanes = power(value, r);
            if (x == 0) everything = lanes;
            zero = (zero + lanes) % MOD;
        }
        return (int) ((everything - zero * power(8, MOD - 2) % MOD + MOD) % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long r = in.nextLong();
        int t = in.nextInt();
        int[][] types = new int[t][];
        for (int i = 0; i < t; i++) {
            types[i] = new int[in.nextInt()];
            for (int j = 0; j < types[i].length; j++) types[i][j] = in.nextInt();
        }
        System.out.println(firstWins(n, r, types));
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
