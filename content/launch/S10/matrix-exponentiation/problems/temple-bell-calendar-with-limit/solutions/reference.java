import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int size = x.length;
        long[][] z = new long[size][size];
        for (int i = 0; i < size; i++)
            for (int k = 0; k < size; k++)
                for (int j = 0; j < size; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        return z;
    }

    static long countCalendars(long n, int k, int m) {
        int[] place = new int[1 << (k - 1)];
        int[] states = new int[1 << (k - 1)];
        int size = 0;
        for (int mask = 0; mask < (1 << (k - 1)); mask++)
            if (Integer.bitCount(mask) <= m) {
                place[mask] = size;
                states[size++] = mask;
            }
        long[][] step = new long[size][size];
        for (int a = 0; a < size; a++) {
            int mask = states[a];
            for (int day = 0; day < 2; day++)
                if (Integer.bitCount(mask) + day <= m) {
                    int after = ((mask << 1) | day) & ((1 << (k - 1)) - 1);
                    step[place[after]][a]++;
                }
        }
        long[] now = new long[size];
        now[0] = 1;
        for (long e = n; e > 0; e >>= 1) {
            if ((e & 1) == 1) {
                long[] out = new long[size];
                for (int i = 0; i < size; i++) {
                    for (int j = 0; j < size; j++) out[i] = (out[i] + step[i][j] * now[j]) % MOD;  // viz: row
                }
                now = out;
            }
            step = times(step, step);
        }
        long total = 0;
        for (long x : now) total = (total + x) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt(), m = in.nextInt();
        System.out.println(countCalendars(n, k, m));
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
