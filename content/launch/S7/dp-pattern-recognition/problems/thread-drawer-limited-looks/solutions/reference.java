import java.io.*;
import java.util.*;

public class Main {
    static long fewestLooks(int[] freq, int h) {
        int n = freq.length;
        final long far = 1000000000000L;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + freq[i];
        long[][] best = new long[n + 1][n + 1], now = new long[n + 1][n + 1];
        for (int l = 0; l <= n; l++)
            for (int r = l + 1; r <= n; r++) best[l][r] = far;
        for (int depth = 1; depth <= h; depth++) {
            for (int length = 1; length <= n; length++) {
                int stop = n - length + 1;  // viz: len
                for (int l = 0; l < stop; l++) {
                    int r = l + length;
                    long side = far;
                    for (int m = l; m < r; m++) side = Math.min(side, best[l][m] + best[m + 1][r]);
                    now[l][r] = Math.min(far, side + total[r] - total[l]);
                }
            }
            long[][] swap = best;
            best = now;
            now = swap;
        }
        return best[0][n] < far ? best[0][n] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), h = in.nextInt();
        int[] freq = new int[n];
        for (int i = 0; i < n; i++) freq[i] = in.nextInt();
        System.out.println(fewestLooks(freq, h));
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
