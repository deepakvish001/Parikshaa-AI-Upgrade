import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static int findRoot(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // a, b: wishes of rows and columns. rows[i], cols[i]: 1-based holder i. Return k counts.
    static long[] waysAfterEach(int[] a, int[] b, int[] rows, int[] cols) {
        int h = a.length, n = h + b.length;
        int[] odd = new int[n], parent = new int[n], sz = new int[n];
        int bad = 0;
        for (int i = 0; i < n; i++) {
            odd[i] = i < h ? a[i] : b[i - h];
            bad += odd[i];
            parent[i] = i;
            sz[i] = 1;
        }
        long power = 1;
        long[] out = new long[rows.length];
        for (int i = 0; i < rows.length; i++) {
            int x = findRoot(parent, rows[i] - 1);
            int y = findRoot(parent, h + cols[i] - 1);
            if (x == y) {
                power = power * 2 % MOD;
            } else {
                if (sz[x] < sz[y]) {
                    int t = x;
                    x = y;
                    y = t;
                }
                bad -= odd[x] + odd[y];
                parent[y] = x;
                sz[x] += sz[y];
                odd[x] ^= odd[y];
                bad += odd[x];
            }
            out[i] = bad > 0 ? 0 : power;  // viz: add
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), k = in.nextInt();
        int[] a = new int[h], b = new int[w], rows = new int[k], cols = new int[k];
        for (int i = 0; i < h; i++) a[i] = in.nextInt();
        for (int i = 0; i < w; i++) b[i] = in.nextInt();
        for (int i = 0; i < k; i++) {
            rows[i] = in.nextInt();
            cols[i] = in.nextInt();
        }
        long[] out = waysAfterEach(a, b, rows, cols);
        StringBuilder text = new StringBuilder();
        for (int i = 0; i < k; i++) text.append(out[i]).append(i + 1 < k ? " " : "\n");
        System.out.print(text);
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
