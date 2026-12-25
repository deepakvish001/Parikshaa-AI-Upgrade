import java.io.*;
import java.util.*;

public class Main {
    static long powerMod(long b, long e, long p) {
        long r = 1 % p;
        for (b %= p; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    // a holds the k multipliers of the tape. Return the first second showing b, or -1.
    static long firstSecond(long p, int k, long b, long[] a) {
        long turn = 1, target = b;
        long[] row = new long[k];
        for (int r = 0; r < k; r++) {
            row[r] = target;
            turn = turn * a[r] % p;
            target = target * powerMod(a[r], p - 2, p) % p;
        }
        long m = (long) Math.sqrt((double) (p / k)) + 1;
        long back = powerMod(turn, p - 2, p);
        int mask = (1 << 23) - 1;
        int[] key = new int[mask + 1], where = new int[mask + 1];
        int offset = 0;
        for (long j = 0; j < m; j++) {
            for (int r = 0; r < k; r++, offset++) {
                int v = (int) row[r];
                int h = (v * -1640531535) >>> 9;
                while (key[h] != 0 && key[h] != v) h = (h + 1) & mask;
                if (key[h] == 0) {
                    key[h] = v;
                    where[h] = offset;  // viz: put
                }
                row[r] = row[r] * back % p;
            }
        }
        long step = powerMod(turn, m, p), big = 1;
        for (long i = 0; i <= (p - 1) / m + 1; i++) {
            int h = ((int) big * -1640531535) >>> 9;
            while (key[h] != 0 && key[h] != (int) big) h = (h + 1) & mask;
            if (key[h] != 0) return i * m * k + where[h];  // viz: hit
            big = big * step % p;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        int k = in.nextInt();
        long b = in.nextLong();
        long[] a = new long[k];
        for (int i = 0; i < k; i++) a[i] = in.nextLong();
        System.out.println(firstSecond(p, k, b, a));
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
