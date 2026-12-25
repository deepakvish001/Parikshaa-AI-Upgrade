import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e, long p) {
        long r = 1 % p;
        for (; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    static int[] keys, vals;
    static int mask;
    static long p, step, back;

    static int slot(long y) {
        int h = (int) ((y * 0x9E3779B1L) >>> 7) & mask;
        while (keys[h] != 0 && keys[h] != (int) y) h = (h + 1) & mask;
        return h;
    }

    static long logOf(long y) {
        for (long giant = 0; ; giant++) {
            int h = slot(y);
            if (keys[h] != 0) return giant * step + vals[h];
            y = y * back % p;
        }
    }

    // marks holds pairs {s, t}. Return the number after T nights.
    static long dialAfter(long mod, long a, long x, long T, long[][] marks) {
        // TODO: your code here
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
