import java.io.*;
import java.util.*;

public class Main {
    static Long[][][] memo = new Long[31][31][31];
    static int A, B, C, F;

    static long value(long x, int i, int j, int k) {
        if (x == 0) return 0;
        if (memo[i][j][k] != null) return memo[i][j][k];
        long trade = value(x / A, i + 1, j, k) + value(x / B, i, j + 1, k) + value(x / C, i, j, k + 1) - F;
        memo[i][j][k] = Math.max(x, trade);  // viz: coupon
        return memo[i][j][k];
    }

    static long bestCoupon(int n, int a, int b, int c, int f) {
        A = a;
        B = b;
        C = c;
        F = f;
        return value(n, 0, 0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), c = in.nextInt(), f = in.nextInt();
        System.out.println(bestCoupon(n, a, b, c, f));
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
