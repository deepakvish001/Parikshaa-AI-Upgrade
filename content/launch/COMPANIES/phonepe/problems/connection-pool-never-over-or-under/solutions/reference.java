import java.io.*;
import java.util.*;

public class Main {
    static int safeOrders(int cap, int s, int a, int b) {
        final long mod = 1000000007L;
        if (s + a - b < 0 || s + a - b > cap) return 0;
        int n = a + b;
        long[] fact = new long[n + 1];
        long[] inverse = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], power = mod - 2, result = 1;
        while (power > 0) {
            if ((power & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            power >>= 1;
        }
        inverse[n] = result;
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
        int period = cap + 2;
        long total = 0;
        for (int x = a % period; x <= n; x += period) {
            total = (total + fact[n] * inverse[x] % mod * inverse[n - x]) % mod;  // viz: plus
        }
        int first = Math.floorMod(b - s - 1, period);
        for (int x = first; x <= n; x += period) {
            total = (total + mod - fact[n] * inverse[x] % mod * inverse[n - x] % mod) % mod;  // viz: minus
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cap = in.nextInt();
        int s = in.nextInt();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(safeOrders(cap, s, a, b));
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
