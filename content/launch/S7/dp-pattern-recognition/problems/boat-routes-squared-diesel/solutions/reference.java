import java.io.*;
import java.util.*;

public class Main {
    static long dieselSum(int n, int[][] channels) {
        final long mod = 1000000007L;
        int m = channels.length;
        int[] head = new int[n + 1], next = new int[m + 1];
        for (int i = 0; i < m; i++) {
            next[i + 1] = head[channels[i][0]];
            head[channels[i][0]] = i + 1;
        }
        long[] routes = new long[n + 1], lengths = new long[n + 1], squares = new long[n + 1];
        routes[1] = 1;
        for (int u = 1; u < n; u++) {
            long c = routes[u], s = lengths[u], q = squares[u];
            for (int e = head[u]; e != 0; e = next[e]) {
                int v = channels[e - 1][1];
                long w = channels[e - 1][2];
                routes[v] = (routes[v] + c) % mod;
                lengths[v] = (lengths[v] + s + w * c) % mod;
                squares[v] = (squares[v] + q + 2 * w * s + (w * w % mod) * c) % mod;  // viz: ch
            }
        }
        return squares[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] channels = new int[m][3];
        for (int[] e : channels)
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
        System.out.println(dieselSum(n, channels));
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
