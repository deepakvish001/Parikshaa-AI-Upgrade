import java.io.*;
import java.util.*;

public class Main {
    static int countPlans(int n, int g, int p, int[] needs, int[] earns) {
        final int mod = 1000000007;
        int[][] ways = new int[g + 1][p + 1];
        ways[0][0] = 1;
        for (int k = 0; k < n; k++) {
            int need = needs[k], earn = earns[k];
            for (int w = g; w >= need; w--) {
                int[] old = ways[w - need];  // viz: take
                for (int q = 0; q <= p; q++) {
                    int t = Math.min(p, q + earn);
                    ways[w][t] = (ways[w][t] + old[q]) % mod;
                }
            }
        }
        int total = 0;
        for (int w = 0; w <= g; w++) total = (total + ways[w][p]) % mod;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), g = in.nextInt(), p = in.nextInt();
        int[] needs = new int[n];
        int[] earns = new int[n];
        for (int i = 0; i < n; i++) needs[i] = in.nextInt();
        for (int i = 0; i < n; i++) earns[i] = in.nextInt();
        System.out.println(countPlans(n, g, p, needs, earns));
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
