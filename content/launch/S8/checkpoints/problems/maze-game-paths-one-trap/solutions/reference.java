import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static long[] fact, inv;

    static long ways(int dx, int dy) {
        return fact[dx + dy] * inv[dx] % M * inv[dy] % M;
    }

    // traps[i] = {x, y}. Return the paths with at most one trap, modulo 1000000007.
    static long safePaths(int w, int h, int[][] traps) {
        int size = w + h + 1;
        fact = new long[size];
        inv = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
        long base = fact[size - 1], e = M - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % M;
            base = base * base % M;
            e >>= 1;
        }
        inv[size - 1] = r;
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        int m = traps.length + 1;
        int[][] points = Arrays.copyOf(traps, m);
        points[m - 1] = new int[] {w, h};
        Arrays.sort(points, (p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);
        long[] first = new long[m], second = new long[m];
        for (int i = 0; i < m; i++) {
            int x = points[i][0], y = points[i][1];
            long once = 0, twice = 0;
            for (int j = 0; j < i; j++) {
                if (points[j][1] > y) continue;
                long way = ways(x - points[j][0], y - points[j][1]);
                once = (once + first[j] * way) % M;
                twice = (twice + second[j] * way) % M;
            }
            first[i] = (ways(x, y) - once + M) % M;  // viz: point
            second[i] = (once - twice + M) % M;
        }
        return (first[m - 1] + second[m - 1]) % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt(), h = in.nextInt(), k = in.nextInt();
        int[][] traps = new int[k][2];
        for (int i = 0; i < k; i++) {
            traps[i][0] = in.nextInt();
            traps[i][1] = in.nextInt();
        }
        System.out.println(safePaths(w, h, traps));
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
