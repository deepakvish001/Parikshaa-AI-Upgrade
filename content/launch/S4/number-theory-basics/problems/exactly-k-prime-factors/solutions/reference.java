import java.io.*;
import java.util.*;

public class Main {
    static final int LIMIT = 1000000;

    public static void main(String[] args) throws IOException {
        // omega[x] = number of distinct primes of x. A p that still has omega[p] == 0 is a prime:
        // no smaller prime divides it. Then every multiple of p gets 1 more distinct prime.
        byte[] omega = new byte[LIMIT + 1];
        for (int p = 2; p <= LIMIT; p++) {
            if (omega[p] == 0) {
                for (int m = p; m <= LIMIT; m += p) omega[m]++;   // viz: prime
            }
        }
        // pre[k][x] = how many numbers from 1 to x have exactly k distinct primes (k = 1..7)
        int[][] pre = new int[8][LIMIT + 1];
        for (int k = 1; k <= 7; k++)
            for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k ? 1 : 0);
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int res = pre[k][n];
            out.append(res).append('\n');   // viz: query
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
