import java.io.*;
import java.util.*;

public class Main {
    // a[i] costumes of colour i. Return the number of rows with exactly k twin pairs, mod 1000000007.
    static long countRacks(int m, int k, int[] a) {
        long mod = 1000000007L;
        int n = 0;
        for (int x : a) n += x;
        long[][] pick = new long[n + 2][n + 2];
        for (int i = 0; i <= n + 1; i++) {
            pick[i][0] = 1;
            for (int j = 1; j <= i; j++) pick[i][j] = (pick[i - 1][j - 1] + pick[i - 1][j]) % mod;
        }
        long[] ways = {1};
        int length = 0;
        for (int c : a) {
            long[] nxt = new long[length + c];
            int gaps = length + 1;
            for (int s = 0; s < ways.length; s++) {
                if (ways[s] == 0) continue;
                for (int b = 1; b <= Math.min(c, gaps); b++) {
                    long base = ways[s] * pick[c - 1][b - 1] % mod;
                    for (int j = Math.max(0, b - (gaps - s)); j <= Math.min(b, s); j++) {
                        int t = s - j + c - b;
                        nxt[t] = (nxt[t] + base * pick[s][j] % mod * pick[gaps - s][b - j]) % mod;
                    }
                }
            }
            ways = nxt;
            length += c;  // viz: colour
        }
        return k < ways.length ? ways[k] : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        System.out.println(countRacks(m, k, a));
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
