import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long countTyings(int n, int[][] ties) {
        long[] fact = new long[n + 2], inverse = new long[n + 2];
        fact[0] = 1;
        for (int i = 1; i <= n + 1; i++) fact[i] = fact[i - 1] * i % MOD;
        long result = 1, base = fact[n + 1];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[n + 1] = result;
        for (int i = n + 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        int[] other = new int[n + 1];
        for (int[] t : ties) {
            other[t[0]] = t[1];
            other[t[1]] = t[0];
        }
        long total = 1;
        int[] waiting = new int[n + 1], free = new int[n + 1];
        int depth = 0;
        for (int peg = 1; peg <= n; peg++) {
            int mate = other[peg];
            if (mate == 0) free[depth]++;
            else if (mate > peg) {
                waiting[depth++] = mate;
                free[depth] = 0;  // viz: open
            } else {
                if (waiting[depth - 1] != peg) return 0;
                int f = free[depth--];
                total = total * (f % 2 == 1 ? 0 : fact[f] * inverse[f / 2] % MOD * inverse[f / 2 + 1] % MOD) % MOD;  // viz: close
            }
        }
        int f = free[0];
        return f % 2 == 1 ? 0 : total * fact[f] % MOD * inverse[f / 2] % MOD * inverse[f / 2 + 1] % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] ties = new int[m][2];
        for (int[] t : ties) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        System.out.println(countTyings(n, ties));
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
