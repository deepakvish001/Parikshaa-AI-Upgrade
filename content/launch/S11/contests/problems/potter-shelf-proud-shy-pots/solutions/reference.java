import java.io.*;
import java.util.*;

public class Main {
    // mood.charAt(i) is the mood of pot i + 1. Return the number of happy rows modulo 1000000007.
    static long shelfRows(int n, String mood) {
        final long mod = 1000000007;
        if (n == 1) return 1;
        long[][] ways = new long[3][n + 3];
        if (mood.charAt(0) != 'P') {
            ways[0][1] = 1;
            ways[1][1] = 2;
        }
        for (int i = 1; i < n; i++) {
            char kind = mood.charAt(i);
            long[][] next = new long[3][n + 3];
            int top = Math.min(i, n - i) + 1;
            for (int w = 0; w < 3; w++) {
                long open = 2 - w;
                for (int k = 1; k <= top; k++) {
                    long v = ways[w][k];
                    if (v == 0) continue;
                    if (kind != 'P') {
                        next[w][k + 1] = (next[w][k + 1] + v * (k + 1 - w)) % mod;
                        if (open > 0) next[w + 1][k + 1] = (next[w + 1][k + 1] + v * open) % mod;
                    }
                    if (kind != 'S') {
                        next[w][k - 1] = (next[w][k - 1] + v * (k - 1)) % mod;
                        if (open > 0) next[w + 1][k] = (next[w + 1][k] + v * open) % mod;
                    }
                    if (kind == 'A') next[w][k] = (next[w][k] + v * (2 * k - w)) % mod;
                }
            }
            ways = next;  // viz: pot
        }
        return ways[2][1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        System.out.println(shelfRows(n, in.next()));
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
