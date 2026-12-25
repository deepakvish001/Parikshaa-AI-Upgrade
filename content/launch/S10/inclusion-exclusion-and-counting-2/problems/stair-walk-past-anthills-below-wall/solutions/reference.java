import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inverse;

    static long good(int ax, int ay, int bx, int by) {
        int east = bx - ax, north = by - ay, steps = east + north;
        long ways = fact[steps] * inverse[east] % MOD * inverse[north] % MOD;
        int low = by - ax - 1;
        if (low >= 0) ways -= fact[steps] * inverse[low] % MOD * inverse[steps - low] % MOD;
        return (ways + MOD) % MOD;
    }

    static long countWalks(int n, int m, int[][] hills) {
        int top = n + m;
        fact = new long[top + 1];
        inverse = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) {
            fact[i] = fact[i - 1] * i % MOD;  // viz: fact
        }
        long result = 1, base = fact[top];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[top] = result;
        for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        int[][] points = Arrays.copyOf(hills, hills.length + 1);
        points[hills.length] = new int[] {n, m};
        Arrays.sort(points, 0, hills.length, (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        long[] first = new long[points.length];
        for (int i = 0; i < points.length; i++) {
            int x = points[i][0], y = points[i][1];
            long value = good(0, 0, x, y);
            for (int j = 0; j < i; j++) {
                if (points[j][1] <= y)
                    value = (value - first[j] * good(points[j][0], points[j][1], x, y)) % MOD;
            }
            first[i] = (value + MOD) % MOD;  // viz: point
        }
        return first[points.length - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] hills = new int[k][2];
        for (int[] h : hills) {
            h[0] = in.nextInt();
            h[1] = in.nextInt();
        }
        System.out.println(countWalks(n, m, hills));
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
