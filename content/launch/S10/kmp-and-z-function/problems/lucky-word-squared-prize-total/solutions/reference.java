import java.io.*;
import java.util.*;

public class Main {
    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = result * base % 1000000007L;
            base = base * base % 1000000007L;
        }
        return result;
    }

    // Return the sum over all k^n tickets of (number of places of p) squared, modulo 1000000007.
    static long totalPrize(long n, int k, char[] p) {
        final long mod = 1000000007L;
        int m = p.length;
        if (m > n) return 0;
        int[] pi = new int[m];
        for (int i = 1; i < m; i++) {
            int j = pi[i - 1];
            while (j > 0 && p[i] != p[j]) j = pi[j - 1];
            pi[i] = j + (p[i] == p[j] ? 1 : 0);  // viz: border
        }
        long starts = n - m + 1;
        long single = starts % mod * power(k, n - m) % mod;
        long pairs = 0;
        for (int border = pi[m - 1]; border > 0; border = pi[border - 1]) {
            long d = m - border;
            if (d < starts) {
                pairs = (pairs + (starts - d) % mod * power(k, n - m - d)) % mod;  // viz: period
            }
        }
        long far = starts - m;
        if (far > 0) {
            long x = far, y = far + 1;
            if (x % 2 == 0) x /= 2;
            else y /= 2;
            long ways = (x % mod) * (y % mod) % mod;
            pairs = (pairs + ways * power(k, n - 2L * m)) % mod;
        }
        return (single + 2 * pairs) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        System.out.println(totalPrize(n, k, in.next().toCharArray()));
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
