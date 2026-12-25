import java.io.*;
import java.util.*;

public class Main {
    static final int TOP = 1000000000;
    static int[] low, high;  // a node turns x into min(max(x, low), high)

    static int on(int x, int a, int b) {
        return Math.min(Math.max(x, a), b);
    }

    static boolean decides(int at, int need) {
        return low[at] >= need || high[at] < need;
    }

    static void put(int at, int a, int b) {
        low[at] = a;
        high[at] = b;
        for (at /= 2; at > 0; at /= 2) {
            int c = low[2 * at + 1], d = high[2 * at + 1];
            low[at] = on(low[2 * at], c, d);
            high[at] = on(high[2 * at], c, d);
        }
    }

    // orders[i] = {k, l, r, b}, k = 1 is fill and k = 2 is drain. Return the q totals.
    static long[] totalsWithoutOne(int[] h, int[][] orders) {
        int n = h.length, q = orders.length, size = 1;
        while (size < q) size *= 2;
        low = new int[2 * size];
        high = new int[2 * size];
        Arrays.fill(low, -1);
        Arrays.fill(high, TOP);
        // the orders that start or end at each well, as linked lists
        int[] head = new int[n + 2], after = new int[2 * q];
        Arrays.fill(head, -1);
        for (int i = 0; i < q; i++) {
            int l = orders[i][1], r = orders[i][2] + 1;
            after[2 * i] = head[l];
            head[l] = 2 * i;
            after[2 * i + 1] = head[r];
            head[r] = 2 * i + 1;
        }
        long[] change = new long[q];
        long total = 0;
        for (int well = 1; well <= n; well++) {
            for (int e = head[well]; e >= 0; e = after[e]) {
                int[] o = orders[e / 2];
                if (e % 2 == 1) put(e / 2 + size, -1, TOP);
                else if (o[0] == 1) put(e / 2 + size, o[3], TOP);
                else put(e / 2 + size, -1, o[3]);
            }
            int x = h[well - 1], v = on(x, low[1], high[1]);
            total += v;  // viz: well
            for (int need = v; need <= v + 1; need++) {
                // the last order that alone decides whether the water is at least need
                if (!decides(1, need)) continue;
                int at = 1;
                while (at < size) at = decides(2 * at + 1, need) ? 2 * at + 1 : 2 * at;
                int order = at - size;
                int a = -1, b = TOP;  // all the other orders together
                for (; at > 1; at /= 2) {
                    int c = low[at ^ 1], d = high[at ^ 1];
                    if (at % 2 == 1) {
                        int e = on(c, a, b), f = on(d, a, b);
                        a = e;
                        b = f;
                    } else {
                        a = on(a, c, d);
                        b = on(b, c, d);
                    }
                }
                change[order] += on(x, a, b) - v;
            }
        }
        for (int i = 0; i < q; i++) change[i] += total;
        return change;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] orders = new int[q][4];
        for (int[] o : orders) for (int k = 0; k < 4; k++) o[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : totalsWithoutOne(h, orders)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
