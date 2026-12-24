import java.io.*;
import java.util.*;

public class Main {
    static int countWays(int n, int x, int[] note) {
        int mod = 1000000007;
        int[] ways = new int[x + 1];
        ways[0] = 1;
        for (int v : note) {
            for (int s = v; s <= x; s++) ways[s] = (ways[s] + ways[s - v]) % mod;
            int now = ways[x];  // viz: value
        }
        return ways[x];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int[] note = new int[n];
        for (int i = 0; i < n; i++) note[i] = in.nextInt();
        System.out.println(countWays(n, x, note));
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
