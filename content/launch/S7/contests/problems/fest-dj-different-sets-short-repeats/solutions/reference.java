import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // s is the practice list, k the most equal songs in a row. Return the count modulo MOD.
    static long countSets(String s, int k) {
        long[][] ends = new long[26][k];
        long[] group = new long[26];
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            long first = (1 + total - group[c] + MOD) % MOD;
            long dropped = ends[c][k - 1];
            for (int r = k - 1; r > 0; r--) ends[c][r] = ends[c][r - 1];
            ends[c][0] = first;
            long fresh = (group[c] + first - dropped + MOD) % MOD;
            total = (total + fresh - group[c] + MOD) % MOD;  // viz: song
            group[c] = fresh;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int k = in.nextInt();
        String s = in.next();
        System.out.println(countSets(s, k));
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
