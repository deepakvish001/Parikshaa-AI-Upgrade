import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    // Return the number of different non-empty subsequences of s, modulo MOD.
    static long countLeftovers(String s) {
        long[] ends = new long[26];
        long total = 0;
        for (char ch : s.toCharArray()) {
            long fresh = (total + 1) % MOD;
            long old = ends[ch - 'a'];
            total = (total + fresh - old + MOD) % MOD;
            ends[ch - 'a'] = fresh;  // viz: card
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(countLeftovers(s));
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
