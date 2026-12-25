import java.io.*;
import java.util.*;

public class Main {
    static long bestTotal(int[] a, int[] b) {
        int n = a.length, m = b.length;
        long[][] table = new long[n][m];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                long value = (long) a[i] * b[j];
                if (i > 0 && j > 0 && table[i - 1][j - 1] > 0) value += table[i - 1][j - 1];
                if (i > 0 && table[i - 1][j] > value) value = table[i - 1][j];
                if (j > 0 && table[i][j - 1] > value) value = table[i][j - 1];
                table[i][j] = value;  // viz: cell
            }
        }
        return table[n - 1][m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        System.out.println(bestTotal(a, b));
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
