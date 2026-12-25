import java.io.*;
import java.util.*;

public class Main {
    static long countWalls(int n, int L) {
        long mod = 1000000007L;
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            long total = ways[i - 1];
            if (i == L) total += 1;
            else if (i > L) total += ways[i - L - 1];
            ways[i] = total % mod;  // viz: metre
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        System.out.println(countWalls(n, L));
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
