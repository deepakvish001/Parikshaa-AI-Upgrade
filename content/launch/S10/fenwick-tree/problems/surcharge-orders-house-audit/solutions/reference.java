import java.io.*;
import java.util.*;

public class Main {
    // orders[t] is {l, r, x}; asks[k] is {i, a, b}. Return one answer per ask.
    static long[] houseCharges(int n, int[][] orders, int[][] asks) {
        int m = orders.length, q = asks.length;
        List<List<int[]>> events = new ArrayList<>();
        for (int t = 0; t <= m; t++) events.add(new ArrayList<>());
        for (int k = 0; k < q; k++) {
            events.get(asks[k][2]).add(new int[] {k, 1});
            events.get(asks[k][1] - 1).add(new int[] {k, -1});
        }
        long[] tree = new long[n + 2];
        long[] out = new long[q];
        for (int t = 1; t <= m; t++) {
            int left = orders[t - 1][0], right = orders[t - 1][1], x = orders[t - 1][2];
            for (int at = left; at <= n; at += at & -at) tree[at] += x;
            for (int at = right + 1; at <= n; at += at & -at) tree[at] -= x;
            for (int[] e : events.get(t)) {
                long value = 0;
                for (int at = asks[e[0]][0]; at > 0; at -= at & -at) value += tree[at];
                out[e[0]] += e[1] * value;  // viz: take
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] orders = new int[m][3], asks = new int[q][3];
        for (int[] o : orders) for (int k = 0; k < 3; k++) o[k] = in.nextInt();
        for (int[] a : asks) for (int k = 0; k < 3; k++) a[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : houseCharges(n, orders, asks)) sb.append(x).append('\n');
        System.out.print(sb);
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
