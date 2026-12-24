import java.io.*;
import java.util.*;

public class Main {
    static long payWays(int[] values, int amount) {
        long[] ways = new long[amount + 1];
        ways[0] = 1;
        for (int v : values) {
            for (int s = amount; s >= v; s--) {  // viz: token
                long total = ways[s] + ways[s - v];
                if (s >= 2 * v) total += ways[s - 2 * v];
                ways[s] = total % 1000000007;
            }
        }
        return ways[amount];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), amount = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        System.out.println(payWays(values, amount));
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
