import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] row;

    static long take(long start, long period) {
        long value = 0;
        for (long j = (start % period + period) % period; j < row.length; j += period) value += row[(int) j];  // viz: take
        return value % MOD;
    }

    static long capped(int n, int a, int b, int top) {
        if (Math.max(a, b) > top) return 0;
        return take((n + b - a) / 2, top + 2) - take((n + (long) a + b + 2) / 2, top + 2);
    }

    static long countClimbs(int n, int a, int b, int h) {
        if (Math.max(a, b) > h || ((n + b - a) & 1) != 0) return 0;
        long[] inverse = new long[n + 2];
        row = new long[n + 1];
        inverse[1] = 1;
        row[0] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = MOD - MOD / i * inverse[(int) (MOD % i)] % MOD;
        for (int j = 1; j <= n; j++) row[j] = row[j - 1] * (n - j + 1) % MOD * inverse[j] % MOD;
        return ((capped(n, a, b, h) - capped(n, a, b, h - 1)) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), h = in.nextInt();
        System.out.println(countClimbs(n, a, b, h));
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
