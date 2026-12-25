import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long plane(long p, long q, long r) {
        r = ((r % MOD) + MOD) % MOD;
        return ((p % MOD) * (q % MOD) % MOD - r * r % MOD + MOD) % MOD;
    }

    // points[i] = {x, y, z}. Return the sum of squared areas over all pairs, modulo 10^9 + 7.
    static long sheetTotal(int[][] points) {
        long xx = 0, yy = 0, zz = 0, xy = 0, xz = 0, yz = 0;
        for (int[] p : points) {
            long x = p[0], y = p[1], z = p[2];
            xx += x * x; yy += y * y; zz += z * z;
            xy += x * y; xz += x * z; yz += y * z;  // viz: cable
        }
        return (plane(xx, yy, xy) + plane(xx, zz, xz) + plane(yy, zz, yz)) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] points = new int[n][];
        for (int i = 0; i < n; i++) points[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(sheetTotal(points));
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
