import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    // Return the number of tilings of a 2 x n board, modulo MOD.
    static long countLayouts(int n) {
        long[] full = new long[n + 1];
        long[] half = new long[n + 1];
        full[0] = 1;
        full[1] = 1;
        for (int i = 2; i <= n; i++) {
            half[i] = (half[i - 1] + full[i - 2]) % MOD;
            full[i] = (full[i - 1] + full[i - 2] + 2 * half[i - 1]) % MOD;  // viz: column
        }
        return full[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        System.out.println(countLayouts(n));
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
