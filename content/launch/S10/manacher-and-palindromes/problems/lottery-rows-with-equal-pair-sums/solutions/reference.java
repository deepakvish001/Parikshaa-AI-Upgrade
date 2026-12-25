import java.io.*;
import java.util.*;

public class Main {
    // Return the number of paired blocks with at least k tickets.
    static long pairSumRows(long[] a, int k) {
        int m = a.length - 1;
        int size = 2 * m + 1;
        long[] t = new long[size];
        Arrays.fill(t, Long.MIN_VALUE);
        for (int i = 0; i < m; i++) t[2 * i + 1] = a[i + 1] - a[i];
        int[] d = new int[size];
        int need = k - 1, center = 0, right = 0;
        long total = 0;
        for (int c = 0; c < size; c++) {
            int r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
            while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
            d[c] = r;
            if (c + r > right) { center = c; right = c + r; }
            if (r >= need) total += (r - need) / 2 + 1;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(pairSumRows(a, k));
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
