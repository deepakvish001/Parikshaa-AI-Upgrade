import java.io.*;
import java.util.*;

public class Main {
    // floor holds one string per row. Return the number of paths that end with the light off.
    static long darkWays(String[] floor) {
        final long mod = 1000000007;
        int rows = floor.length, cols = floor[0].length();
        long[] off = new long[cols], on = new long[cols];
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                long a = off[j], b = on[j];
                if (i == 0 && j == 0) a = 1;
                if (j > 0) {
                    a = (a + off[j - 1]) % mod;
                    b = (b + on[j - 1]) % mod;
                }
                char cell = floor[i].charAt(j);
                if (cell == '#') a = b = 0;
                else if (cell == 'S') {
                    long t = a;
                    a = b;
                    b = t;
                }
                off[j] = a; on[j] = b;  // viz: cell
            }
        }
        return off[cols - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] floor = new String[r];
        for (int i = 0; i < r; i++) floor[i] = in.next();
        System.out.println(darkWays(floor));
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
