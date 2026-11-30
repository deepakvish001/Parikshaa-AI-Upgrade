import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Wrong: it takes n % MOD at the top "to keep the numbers small", and then divides the
    // reduced number. (n mod p) / b is not floor(n / b) mod p once n > p, so every child size is wrong.
    static long treeCost(long a, long b, int c, long n) {
        if (n == 0) return 0;
        n %= MOD;
        long here = 1;
        for (int i = 0; i < c; i++) here = here * n % MOD;
        long rest = treeCost(a, b, c, n / b);
        return (here + a * rest) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            int c = in.nextInt();
            long n = in.nextLong();
            out.append(treeCost(a, b, c, n)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
