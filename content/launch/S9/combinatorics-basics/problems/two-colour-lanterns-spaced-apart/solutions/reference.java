import java.io.*;
import java.util.*;

public class Main {
    static long[] fact, inv;
    static final long M = 1000000007;

    static long pick(int a, int c) {
        return fact[a] * inv[c] % M * inv[a - c] % M;
    }

    static long cuts(int items, int blocks) {
        if (items == 0 || blocks == 0) return items == blocks ? 1 : 0;
        if (blocks > items) return 0;
        return pick(items - 1, blocks - 1);
    }

    static long countRows(int n, int r, int y, int p, int q) {
        int size = n + r + y + 1;
        fact = new long[size];
        inv = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
        long b = fact[size - 1], e = M - 2, last = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) last = last * b % M;
        inv[size - 1] = last;
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long total = 0;
        for (int x = 0; x <= r; x++) {
            for (int z = Math.max(0, x - 1); z <= Math.min(y, x + 1); z++) {
                long free = (long) n - r - y - (long) (r - x) * p - (long) (y - z) * q;
                if (free >= 0) {
                    long orders = (x == z && x > 0) ? 2 : 1;
                    long words = orders * cuts(r, x) % M * cuts(y, z) % M;
                    total = (total + words * pick((int) free + r + y, r + y)) % M;  // viz: blocks
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int r = in.nextInt();
        int y = in.nextInt();
        int p = in.nextInt();
        int q = in.nextInt();
        System.out.println(countRows(n, r, y, p, q));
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
