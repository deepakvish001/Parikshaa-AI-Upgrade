import java.io.*;
import java.util.*;

public class Main {
    static long markTotal(long n, long m) {
        final long mod = 1000000007L;
        long total = 0;
        for (long d = m; d <= n;) {
            long q = n / d;
            long last = n / q;
            long a = d + last, b = last - d + 1;
            if (a % 2 == 0) a /= 2; else b /= 2;
            long block = (a % mod) * (b % mod) % mod;
            total = (total + block * (q % mod)) % mod; // viz: block
            d = last + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long m = in.nextLong();
        System.out.println(markTotal(n, m));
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
