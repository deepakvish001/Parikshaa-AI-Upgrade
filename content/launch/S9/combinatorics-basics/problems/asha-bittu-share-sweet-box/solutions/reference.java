import java.io.*;
import java.util.*;

public class Main {
    static long shareWays(long[] c) {
        final long MOD = 1000000007L;
        long every = 1, one = 1;
        for (long x : c) {
            every = every * ((x + 1) * (x + 2) / 2 % MOD) % MOD;  // viz: kind
            one = one * ((x + 1) % MOD) % MOD;
        }
        return ((every - 2 * one + 1) % MOD + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] c = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        System.out.println(shareWays(c));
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
