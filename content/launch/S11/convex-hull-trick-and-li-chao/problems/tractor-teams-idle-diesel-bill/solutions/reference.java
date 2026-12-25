import java.io.*;
import java.util.*;

public class Main {
    // Is a * b <= c * d, in exact 128-bit arithmetic?
    static boolean notMore(long a, long b, long c, long d) {
        long h1 = Math.multiplyHigh(a, b), h2 = Math.multiplyHigh(c, d);
        if (h1 != h2) return h1 < h2;
        return Long.compareUnsigned(a * b, c * d) <= 0;
    }

    // Return the smallest total cost.
    static long teamCost(int n, int k, long fee, long[] power) {
        long[] a = power.clone();
        Arrays.sort(a);
        long[] dp = new long[n + 1], slope = new long[n + 1], base = new long[n + 1];
        int head = 0, size = 0;
        for (int i = k; i <= n; i++) {
            int j = i - k;
            if (j == 0 || j >= k) {
                long m = -2 * a[j], c = dp[j] + a[j] * a[j];
                boolean use = true;
                if (size > head && slope[size - 1] == m) {
                    if (base[size - 1] <= c) use = false;
                    else size--;
                }
                if (use) {
                    while (size - head >= 2 && notMore(c - base[size - 2], slope[size - 2] - slope[size - 1], base[size - 1] - base[size - 2], slope[size - 2] - m)) size--;
                    slope[size] = m;  // viz: add
                    base[size++] = c;
                }
            }
            long x = a[i - 1];
            while (size - head >= 2 && slope[head + 1] * x + base[head + 1] <= slope[head] * x + base[head]) head++;
            dp[i] = fee + x * x + slope[head] * x + base[head];  // viz: cut
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long fee = in.nextLong();
        long[] power = new long[n];
        for (int i = 0; i < n; i++) power[i] = in.nextLong();
        System.out.println(teamCost(n, k, fee, power));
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
