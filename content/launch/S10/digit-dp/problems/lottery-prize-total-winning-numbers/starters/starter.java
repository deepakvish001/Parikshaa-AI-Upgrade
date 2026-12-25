import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[][] cnt = new long[20][100];
    static long[][] val = new long[20][100];

    static long upto(long n, int m) {
        String digits = Long.toString(n);
        long total = 0, front = 0;
        int used = 0, len = digits.length();
        for (int i = 0; i < len; i++) {
            int r = len - 1 - i;
            long shift = 1;
            for (int j = 0; j < r; j++) shift = shift * 10 % MOD;
            for (int d = 0; d < digits.charAt(i) - '0'; d++) {
                int t = ((-used - d) % m + m) % m;
                total = (total + (front * 10 + d) % MOD * shift % MOD * cnt[r][t] + val[r][t]) % MOD;  // viz: block
            }
            front = (front * 10 + digits.charAt(i) - '0') % MOD;
            used += digits.charAt(i) - '0';
        }
        if (used % m == 0) total = (total + n % MOD) % MOD;
        return total;
    }

    // Return the total prize of the winning tickets in [lo, hi], modulo MOD.
    static long prizeTotal(long lo, long hi, int m) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
