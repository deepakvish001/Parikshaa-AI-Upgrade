import java.io.*;
import java.util.*;

public class Main {
    static int[] parentOf;

    static int root(int x) {
        while (parentOf[x] != x) x = parentOf[x] = parentOf[parentOf[x]];
        return x;
    }

    // a[0], b[0] belong to the first station. Return the smallest total cost.
    static long ropewayCost(int n, int[] a, int[] b) {
        final long INF = Long.MAX_VALUE / 4;
        long[] keys = new long[n];
        parentOf = new int[n];
        for (int i = 0; i < n; i++) {
            keys[i] = ((long) (a[i] - b[i]) + 1000000000L) * 100000 + i;
            parentOf[i] = i;
        }
        Arrays.sort(keys);
        int[] order = new int[n];
        for (int k = 0; k < n; k++) order[k] = (int) (keys[k] % 100000);
        int[] comp = new int[n], mate = new int[n];
        long[] cost = new long[n];
        long total = 0;
        int left = n - 1;
        while (left > 0) {
            for (int i = 0; i < n; i++) {
                comp[i] = root(i);
                cost[i] = INF;
            }
            for (int side = 0; side < 2; side++) {
                int[] gain = side == 1 ? a : b, own = side == 1 ? b : a;
                long v1 = INF, v2 = INF;
                int i1 = 0, i2 = 0, g1 = -1;
                for (int k = 0; k < n; k++) {
                    int i = order[side == 1 ? n - 1 - k : k], g = comp[i];
                    long x = gain[i];
                    if (x < v1) {
                        if (g != g1) { v2 = v1; i2 = i1; }
                        v1 = x; i1 = i; g1 = g;
                    } else if (x < v2 && g != g1) {
                        v2 = x; i2 = i;
                    }
                    long value = (g != g1 ? v1 : v2) + own[i];
                    if (value < cost[g]) {
                        cost[g] = value;
                        mate[g] = g != g1 ? i1 : i2;
                    }
                }
            }
            for (int g = 0; g < n; g++)
                if (comp[g] == g) {
                    int x = root(g), y = root(mate[g]);
                    if (x != y) {
                        parentOf[x] = y;
                        total += cost[g];  // viz: join
                        left--;
                    }
                }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(ropewayCost(n, a, b));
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
