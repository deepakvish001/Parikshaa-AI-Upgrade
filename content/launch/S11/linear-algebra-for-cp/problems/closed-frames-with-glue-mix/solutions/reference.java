import java.io.*;
import java.util.*;

public class Main {
    static int[] parentOf, valueOf;

    static int root(int x) {
        if (parentOf[x] == x) return x;
        int r = root(parentOf[x]);
        if (parentOf[x] != r) {
            valueOf[x] ^= valueOf[parentOf[x]];
            parentOf[x] = r;
        }
        return r;
    }

    // rods[i] is {u, v, w}. Return one count per request.
    static int[] closedFrames(int n, int[][] rods, int[] asks) {
        parentOf = new int[n + 1];
        valueOf = new int[n + 1];
        int[] sz = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parentOf[i] = i;
            sz[i] = 1;
        }
        int[] basis = new int[30];
        int rank = 0, cycles = 0;
        for (int[] rod : rods) {
            int u = rod[0], v = rod[1];
            int a = root(u), b = root(v);
            int mix = valueOf[u] ^ valueOf[v] ^ rod[2];
            if (a != b) {
                if (sz[a] > sz[b]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                parentOf[a] = b;
                valueOf[a] = mix;  // viz: join
                sz[b] += sz[a];
                continue;
            }
            cycles++;  // viz: cycle
            while (mix != 0) {
                int top = 31 - Integer.numberOfLeadingZeros(mix);
                if (basis[top] == 0) {
                    basis[top] = mix;
                    rank++;
                    break;
                }
                mix ^= basis[top];
            }
        }
        long ways = 1;
        for (int i = 0; i < cycles - rank; i++) ways = ways * 2 % 1000000007;
        int[] out = new int[asks.length];
        for (int k = 0; k < asks.length; k++) {
            int t = asks[k];
            while (t != 0) {
                int top = 31 - Integer.numberOfLeadingZeros(t);
                if (basis[top] == 0) break;
                t ^= basis[top];
            }
            out[k] = t != 0 ? 0 : (int) ways;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] rods = new int[m][3];
        for (int[] r : rods)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        int[] asks = new int[q];
        for (int i = 0; i < q; i++) asks[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : closedFrames(n, rods, asks)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
