import java.io.*;
import java.util.*;

public class Main {
    // Arrays use places 1..n. Return the largest total of a route.
    static int bestRoute(int[] val, int[] lc, int[] rc) {
        int n = val.length - 1;
        int[] down = new int[n + 1];
        int best = val[1];
        for (int v = n; v >= 1; v--) {
            int a = Math.max(down[lc[v]], 0);
            int b = Math.max(down[rc[v]], 0);
            down[v] = val[v] + Math.max(a, b);  // viz: house
            best = Math.max(best, val[v] + a + b);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], lc = new int[n + 1], rc = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            lc[i] = in.nextInt();
            rc[i] = in.nextInt();
        }
        System.out.println(bestRoute(val, lc, rc));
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
