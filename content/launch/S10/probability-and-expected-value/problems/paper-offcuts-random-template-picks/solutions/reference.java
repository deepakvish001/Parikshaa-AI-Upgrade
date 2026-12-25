import java.io.*;
import java.util.*;

public class Main {
    // Return the expected number of picks modulo 998244353.
    static long expectedPicks(int n, int[] w, int[] h) {
        final long MOD = 998244353;
        long[] cut = new long[n];
        for (int i = 0; i < n; i++) cut[i] = w[i] * 10000000L + h[i];
        java.util.Arrays.sort(cut);
        int[] heights = h.clone();
        java.util.Arrays.sort(heights);
        int size = 0;
        for (int i = 0; i < n; i++)
            if (size == 0 || heights[i] != heights[size - 1]) heights[size++] = heights[i];
        int[] tree = new int[size + 1];
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int x = 2; x <= n; x++) inv[x] = MOD - (MOD / x) * inv[(int) (MOD % x)] % MOD;
        long total = 0;
        for (int first = n - 1, last = n - 1; first >= 0; first = last) {
            for (; last >= 0 && cut[last] / 10000000L == cut[first] / 10000000L; last--) {
                int y = (int) (cut[last] % 10000000L);
                for (int at = size - java.util.Arrays.binarySearch(heights, 0, size, y); at <= size; at += at & -at)
                    tree[at]++;
            }
            for (int p = first; p > last; p--) {
                int y = (int) (cut[p] % 10000000L);
                int cover = 0;
                for (int at = size - java.util.Arrays.binarySearch(heights, 0, size, y); at > 0; at &= at - 1)
                    cover += tree[at];
                total = (total + inv[cover]) % MOD;  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        System.out.println(expectedPicks(n, w, h));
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
