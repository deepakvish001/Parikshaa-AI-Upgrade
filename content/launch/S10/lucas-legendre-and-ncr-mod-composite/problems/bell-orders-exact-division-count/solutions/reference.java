import java.io.*;
import java.util.*;

public class Main {
    static long upto(long n, long p) {
        long total = 0;
        for (long q = p; q <= n; q *= p) {
            long full = n / q, rest = n % q;
            total += q * (full * (full - 1) / 2) + full * (rest + 1);  // viz: block
        }
        return total;
    }

    static long splitCount(long a, long b, long p) {
        return upto(b, p) - upto(a - 1, p);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), p = in.nextLong();
            out.append(splitCount(a, b, p)).append('\n');
        }
        System.out.print(out);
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
