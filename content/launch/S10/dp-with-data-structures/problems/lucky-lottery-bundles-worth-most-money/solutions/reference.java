import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -(1L << 60);
    static int[][] child;
    static long[] top;
    static int size;
    static void insertKey(int key, long value) {
        int node = 1;
        top[node] = Math.max(top[node], value);
        for (int bit = 19; bit >= 0; bit--) {
            int side = key >> bit & 1;
            if (child[side][node] == 0) child[side][node] = size++;
            node = child[side][node];
            top[node] = Math.max(top[node], value);
        }
    }
    // x and v are 0-based. Return the largest money from lucky bundles.
    static long bestSale(int n, int k, int[] x, int[] v) {
        int limit = 21 * (n + 2);
        child = new int[2][limit];
        top = new long[limit];
        java.util.Arrays.fill(top, LOW);
        size = 2;
        insertKey(0, 0);
        int prefix = 0;
        long money = 0, best = 0;
        for (int i = 0; i < n; i++) {
            prefix ^= x[i];
            money += v[i];
            int node = 1;
            long found = LOW;
            for (int bit = 19; bit >= 0 && node != 0; bit--) {
                int side = prefix >> bit & 1;
                if ((k >> bit & 1) == 1) {
                    node = child[side ^ 1][node];
                } else {
                    int other = child[side ^ 1][node];
                    if (other != 0) found = Math.max(found, top[other]);
                    node = child[side][node];
                }
            }
            if (node != 0) found = Math.max(found, top[node]);
            if (money + found > best) best = money + found;  // viz: sell
            insertKey(prefix, best - money);  // viz: store
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] x = new int[n];
        int[] v = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestSale(n, k, x, v));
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
