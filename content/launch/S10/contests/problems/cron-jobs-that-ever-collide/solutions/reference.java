import java.io.*;
import java.util.*;

public class Main {
    static final int LIMIT = 100;

    static int common(int x, int y) {
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // Job i has period p[i] and first minute a[i]. Return the number of colliding pairs.
    static long collidingPairs(int[] p, int[] a) {
        long[][] cnt = new long[LIMIT + 1][LIMIT];
        for (int i = 0; i < p.length; i++) cnt[p[i]][a[i] % p[i]]++;  // viz: job
        long total = 0;
        for (int x = 1; x <= LIMIT; x++) {
            for (int r = 0; r < x; r++) total += cnt[x][r] * (cnt[x][r] - 1) / 2;
            for (int y = x + 1; y <= LIMIT; y++) {
                int g = common(x, y);
                long[] left = new long[g];
                long[] right = new long[g];
                for (int r = 0; r < x; r++) left[r % g] += cnt[x][r];
                for (int r = 0; r < y; r++) right[r % g] += cnt[y][r];
                for (int r = 0; r < g; r++) total += left[r] * right[r];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        int[] a = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(collidingPairs(p, a));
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
