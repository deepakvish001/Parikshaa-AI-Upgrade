import java.io.*;
import java.util.*;

public class Main {
    // Return the number of valid put/take plans that end with t, modulo 1000000007.
    static long pouchWays(int n, int c, int t, int[] w) {
        long[] ways = new long[c + 1];
        ways[0] = 1;
        for (int x : w) {
            long[] nxt = new long[c + 1];
            for (int v = 0; v <= c; v++) {
                if (v >= x) nxt[v] = ways[v - x];
                if (v + x <= c) nxt[v] = (nxt[v] + ways[v + x]) % 1000000007;
            }
            ways = nxt;  // viz: day
        }
        return ways[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int t = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(pouchWays(n, c, t, w));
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
