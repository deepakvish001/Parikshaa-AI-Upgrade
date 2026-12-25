import java.io.*;
import java.util.*;

public class Main {
    // Return the position of word among all arrangements of its letters, modulo 1000000007.
    static long wordRank(String word) {
        final long MOD = 1000000007L;
        int n = word.length();
        long[] inv = new long[n + 2];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        int[] left = new int[26];
        long ways = 1;
        for (int i = 0; i < n; i++) {
            int c = word.charAt(i) - 'a';
            left[c]++;
            ways = ways * (i + 1) % MOD * inv[left[c]] % MOD;
        }
        long rank = 1;
        for (int i = 0; i < n; i++) {
            int c = word.charAt(i) - 'a';
            int size = n - i;
            long smaller = 0;
            for (int d = 0; d < c; d++) smaller += left[d];
            rank = (rank + ways * smaller % MOD * inv[size]) % MOD;
            ways = ways * left[c] % MOD * inv[size] % MOD;  // viz: pick
            left[c]--;
        }
        return rank;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String word = in.next();
        System.out.println(wordRank(word));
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
