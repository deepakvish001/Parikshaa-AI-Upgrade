import java.io.*;
import java.util.*;

public class Main {
    // Return the number of codes of n digits, modulo 1000000007.
    static long countCodes(int n) {
        final long mod = 1000000007L;
        int[][] jumps = {{4, 6}, {6, 8}, {7, 9}, {4, 8}, {0, 3, 9}, {}, {0, 1, 7}, {2, 6}, {1, 3}, {2, 4}};
        long[] ways = {1, 1, 1, 1, 1, 1, 1, 1, 1, 1};
        for (int length = 2; length <= n; length++) {
            long[] fresh = new long[10];
            for (int d = 0; d < 10; d++) {
                long sum = 0;
                for (int x : jumps[d]) sum += ways[x];
                fresh[d] = sum % mod;  // viz: land
            }
            ways = fresh;
        }
        long total = 0;
        for (long w : ways) total += w;
        return total % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        System.out.println(countCodes(n));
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
