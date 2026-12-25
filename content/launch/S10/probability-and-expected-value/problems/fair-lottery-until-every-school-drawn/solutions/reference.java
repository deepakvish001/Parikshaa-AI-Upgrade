import java.io.*;
import java.util.*;

public class Main {
    // Return the expected number of draws modulo 998244353.
    static long expectedDraws(int n, int[] c) {
        final long MOD = 998244353;
        int tickets = 0;
        for (int size : c) tickets += size;
        long[] f = new long[tickets + 1];
        long[] inv = new long[tickets + 2];
        f[0] = 1;
        inv[1] = 1;
        int top = 0;
        for (int size : c) {
            top += size;
            for (int s = top; s >= size; s--) f[s] = (f[s] - f[s - size] + MOD) % MOD;  // viz: school
        }
        for (int x = 2; x <= tickets + 1; x++) inv[x] = MOD - (MOD / x) * inv[(int) (MOD % x)] % MOD;
        long total = 0;
        for (int s = 1; s <= tickets; s++) {
            total = (total - f[s] * inv[s + 1] % MOD + MOD) % MOD;  // viz: sum
        }
        return total * (tickets + 1) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(expectedDraws(n, c));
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
