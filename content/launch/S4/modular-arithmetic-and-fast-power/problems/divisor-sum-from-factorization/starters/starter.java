import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long cnt = 0, total = 0;   // TODO: the number and the sum of divisors, modulo MOD
        for (int i = 0; i < m; i++) {
            long p = in.nextLong(), e = in.nextLong();
            // TODO: use the prime p and its exponent e
        }
        System.out.print(cnt + "\n" + total + "\n");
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
