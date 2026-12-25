import java.io.*;
import java.util.*;

public class Main {
    // Walk from (0, 0) to (h, w) through (p, q), only down or right. Return the count mod 1000000007.
    static int routes(int h, int w, int p, int q) {
        final int mod = 1000000007;
        int[] ways = new int[w + 1];
        ways[0] = 1;
        for (int i = 0; i <= h; i++) {
            for (int j = 0; j <= w; j++) {
                if (!((i <= p && j <= q) || (i >= p && j >= q))) ways[j] = 0;
                else if (j > 0) ways[j] = (ways[j] + ways[j - 1]) % mod;  // viz: cell
            }
        }
        return ways[w];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), p = in.nextInt(), q = in.nextInt();
        System.out.println(routes(h, w, p, q));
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
