import java.io.*;
import java.util.*;

public class Main {
    static long countPostage(int s, int[] value, int[] stock) {
        final long mod = 1000000007L;
        long[] ways = new long[s + 1];
        ways[0] = 1;
        for (int i = 0; i < value.length; i++) {
            int v = value[i];
            long width = (stock[i] + 1L) * v;
            long[] run = ways.clone();
            for (int total = v; total <= s; total++) run[total] = (run[total] + run[total - v]) % mod;
            for (int total = s; total >= 0; total--) {
                long out = total >= width ? run[(int) (total - width)] : 0;
                ways[total] = (run[total] - out + mod) % mod;
            }
            ways[0] = 1;  // viz: kind
        }
        return ways[s];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] value = new int[n], stock = new int[n];
        for (int i = 0; i < n; i++) {
            value[i] = in.nextInt();
            stock[i] = in.nextInt();
        }
        System.out.println(countPostage(s, value, stock));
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
