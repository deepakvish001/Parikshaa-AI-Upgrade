import java.io.*;
import java.util.*;

public class Main {
    // roles.charAt(h - 1) is the role of height h. Return the number of matching orders, mod 1000000007.
    static long countLineups(int n, String roles) {
        long mod = 1000000007L;
        long[] ways = new long[n + 2], nxt = new long[n + 2];
        ways[0] = 1;
        long done = 0;
        for (int i = 0; i < n; i++) {
            char role = roles.charAt(i);
            Arrays.fill(nxt, 0);
            for (int c = 0; c <= Math.min(i, n - 1); c++) {
                long v = ways[c];
                if (v == 0) continue;
                if (role == 'V' || role == '?') nxt[c + 1] = (nxt[c + 1] + v * (c + 1)) % mod;
                if (role == 'S' || role == '?') nxt[c] = (nxt[c] + v * (2 * c + 2)) % mod;
                if (role == 'P' || role == '?') {
                    if (c > 0) nxt[c - 1] = (nxt[c - 1] + v * (c + 1)) % mod;
                    else if (i == n - 1) done = v;
                }
            }
            long[] t = ways; ways = nxt; nxt = t;  // viz: add
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String roles = in.next();
        System.out.println(countLineups(n, roles));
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
