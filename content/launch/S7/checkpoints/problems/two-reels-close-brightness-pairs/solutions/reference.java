import java.io.*;
import java.util.*;

public class Main {
    static long bestMatch(int d, int[] a, int[] b) {
        int m = b.length;
        long[] row = new long[m + 1];
        long best = 0;
        for (int x : a) {
            long diag = 0;
            for (int j = 1; j <= m; j++) {
                long above = row[j];
                long now = Math.max(above, row[j - 1]);
                int g = Math.abs(x - b[j - 1]);
                if (g <= d) now = Math.max(now, diag + d + 1 - g);
                row[j] = now;
                diag = above;
            }
            best = row[m];  // viz: frame
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), d = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        System.out.println(bestMatch(d, a, b));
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
