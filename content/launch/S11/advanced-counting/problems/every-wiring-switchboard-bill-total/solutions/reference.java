import java.io.*;
import java.util.*;

public class Main {
    // price[d] is the cost for a station with d cables, d = 1..n-1. Return the sum of all bills.
    static long totalBill(int n, long[] price) {
        long mod = 1000000007L;
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[(int) (mod % i)] % mod;
        long total = 0, ways = 1, power = 1;
        for (int d = n - 1; d >= 1; d--) {
            total = (total + price[d] % mod * ways % mod * power) % mod;  // viz: add
            power = power * (n - 1) % mod;
            ways = ways * (d - 1) % mod * inv[n - d] % mod;
        }
        return total * n % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] price = new long[n];
        for (int d = 1; d < n; d++) price[d] = in.nextLong();
        System.out.println(totalBill(n, price));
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
