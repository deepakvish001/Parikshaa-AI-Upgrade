import java.io.*;
import java.util.*;

public class Main {
    static long bestEarning(int[] a, int[] b) {
        long[] row = new long[b.length + 1];
        for (int i = 0; i <= a.length; i++) {
            for (int j = 0; j <= b.length; j++) {
                long best = 0;
                if (i > 0) best = row[j] + (long) (i + j) * a[i - 1];
                if (j > 0) best = Math.max(best, row[j - 1] + (long) (i + j) * b[j - 1]);
                row[j] = best;  // viz: cell
            }
        }
        return row[b.length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        System.out.println(bestEarning(a, b));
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
