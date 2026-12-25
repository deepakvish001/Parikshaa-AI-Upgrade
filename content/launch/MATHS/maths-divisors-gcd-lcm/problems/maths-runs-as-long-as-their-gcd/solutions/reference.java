import java.io.*;
import java.util.*;

public class Main {
    static int common(int x, int y) {
        while (y != 0) { int t = x % y; x = y; y = t; }
        return x;
    }

    static long countRuns(int[] a) {
        long total = 0;
        int[] g = new int[64];
        int[] first = new int[64];
        int size = 0;
        for (int r = 0; r < a.length; r++) {
            int m = 0;
            for (int i = 0; i < size; i++) {
                int h = common(g[i], a[r]);
                if (m == 0 || g[m - 1] != h) {
                    g[m] = h;
                    first[m] = first[i];
                    m++;
                }
            }
            if (m == 0 || g[m - 1] != a[r]) {
                g[m] = a[r];
                first[m] = r;
                m++;
            }
            size = m;
            for (int i = 0; i < size; i++) {
                int end = i + 1 < size ? first[i + 1] - 1 : r;
                long start = (long) r - g[i] + 1;
                if (first[i] <= start && start <= end) total++;  // viz: check
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRuns(a));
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
