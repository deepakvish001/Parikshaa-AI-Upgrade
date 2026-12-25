import java.io.*;
import java.util.*;

public class Main {
    // tags has n numbers. Return the number of ways modulo 1000000007.
    static int countWays(int n, int[] tags) {
        final int mod = 1000000007;
        int[] ways = new int[2 * n + 2];
        int start = n;
        ways[start] = 1;
        int total = 1;
        for (int tag : tags) {
            int stay = start + tag < ways.length ? ways[start + tag] : 0;
            start--;
            if (stay != 0) ways[start + tag] = (ways[start + tag] + stay) % mod;
            total = (total + stay) % mod;  // viz: crate
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tags = new int[n];
        for (int i = 0; i < n; i++) tags[i] = in.nextInt();
        System.out.println(countWays(n, tags));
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
