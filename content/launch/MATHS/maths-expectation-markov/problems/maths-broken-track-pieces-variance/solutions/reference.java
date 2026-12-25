import java.io.*;
import java.util.*;

public class Main {
    // p[i] is a percent, parent[i] the parent of station i (i = 2..n). Return the variance mod 998244353.
    static long pieceVariance(int n, int[] p, int[] parent) {
        final long M = 998244353;
        long inv = 1, base = 100, e = M - 2;
        while (e > 0) {
            if ((e & 1) == 1) inv = inv * base % M;
            base = base * base % M;
            e >>= 1;
        }
        long[] q = new long[n + 1], near = new long[n + 1], square = new long[n + 1];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            q[i] = p[i] * inv % M;
            total = (total + q[i] * ((1 - q[i] + M) % M)) % M;
        }
        for (int v = 2; v <= n; v++) {
            int u = parent[v];
            long both = q[u] * q[v] % M;
            long own = both * ((1 - both + M) % M) % M;
            long cross = 2 * both % M * ((2 - q[u] - q[v] + 2 * M) % M) % M;
            total = (total + own - cross + M) % M;  // viz: track
            near[u] = (near[u] + q[v]) % M;
            near[v] = (near[v] + q[u]) % M;
            square[u] = (square[u] + q[v] * q[v]) % M;
            square[v] = (square[v] + q[u] * q[u]) % M;
        }
        for (int i = 1; i <= n; i++) {
            long w = q[i] * ((1 - q[i] + M) % M) % M;
            total = (total + w * ((near[i] * near[i] - square[i] + M) % M)) % M;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1], parent = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(pieceVariance(n, p, parent));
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
