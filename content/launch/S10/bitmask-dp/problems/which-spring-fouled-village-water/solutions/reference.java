import java.io.*;
import java.util.*;

public class Main {
    // Test k has yes price a[k], no price b[k] and group mask[k].
    static int cheapestSearch(int n, int[] a, int[] b, int[] mask) {
        int far = 1000000000;
        int[] cost = new int[1 << n];
        for (int left = 1; left < (1 << n); left++) {
            int best = (left & (left - 1)) == 0 ? 0 : far;
            if (best != 0) {
                for (int k = 0; k < a.length; k++) {
                    int yes = left & mask[k];
                    if (yes == 0 || yes == left) continue;
                    int value = Math.max(a[k] + cost[yes], b[k] + cost[left ^ yes]);
                    best = Math.min(best, value);
                }
            }
            cost[left] = best;  // viz: keep
        }
        int result = cost[(1 << n) - 1];
        return result >= far ? -1 : result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m], mask = new int[m];
        for (int k = 0; k < m; k++) {
            a[k] = in.nextInt();
            b[k] = in.nextInt();
            String s = in.next();
            for (int i = 0; i < n; i++)
                if (s.charAt(i) == '1') mask[k] |= 1 << i;
        }
        System.out.println(cheapestSearch(n, a, b, mask));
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
