import java.io.*;
import java.util.*;

public class Main {
    // rows[i].charAt(j) is '1' when i and j are partners. Return a string of 0 and 1.
    static String splitShifts(int n, String[] rows) {
        int words = (n + 63) / 64;
        long[][] adj = new long[n][words];
        long[] odd = new long[words];
        long[] ones = new long[words];
        for (int i = 0; i < n; i++) {
            int degree = 0;
            for (int j = 0; j < n; j++)
                if (rows[i].charAt(j) == '1') {
                    adj[i][j >> 6] |= 1L << j;
                    degree++;
                }
            if (degree % 2 == 1) odd[i >> 6] |= 1L << i;
        }
        int[] gone = new int[n];
        long[][] removed = new long[n][];
        int size = 0;
        while (true) {
            int v = -1;
            for (int w = 0; w < words && v < 0; w++)
                if (odd[w] != 0) v = w * 64 + Long.numberOfTrailingZeros(odd[w]);
            if (v < 0) break;
            long[] near = adj[v].clone();
            for (int u = 0; u < n; u++) {
                if ((near[u >> 6] >>> u & 1) == 0) continue;
                for (int w = 0; w < words; w++) adj[u][w] ^= near[w];
                adj[u][u >> 6] ^= 1L << u;
                adj[u][v >> 6] &= ~(1L << v);
            }
            for (int w = 0; w < words; w++) odd[w] ^= near[w];
            odd[v >> 6] &= ~(1L << v);
            removed[size] = near;
            gone[size++] = v;  // viz: peel
        }
        char[] side = new char[n];
        java.util.Arrays.fill(side, '0');
        for (int k = size - 1; k >= 0; k--) {
            int v = gone[k], count = 0;
            for (int w = 0; w < words; w++) count += Long.bitCount(removed[k][w] & ones[w]);
            if (count % 2 == 0) {
                side[v] = '1';  // viz: put
                ones[v >> 6] |= 1L << v;
            } else {
                side[v] = '0';  // viz: other
            }
        }
        return new String(side);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(splitShifts(n, rows));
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
