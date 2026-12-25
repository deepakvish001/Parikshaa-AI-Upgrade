import java.io.*;
import java.util.*;

public class Main {
    static void add(long[] tree, int at, long value) {
        for (; at < tree.length; at += at & -at) tree[at] += value;
    }

    static long bill(long[] times, long[] less, long[] cost, int i) {
        long a = 0, b = 0;
        for (int at = i; at > 0; at -= at & -at) {
            a += times[at];
            b += less[at];
        }
        return a * cost[i] - b;
    }

    // ops[k] is {1, l, r, x} or {2, l, r, 0}. Return the answers of the type 2 messages.
    static List<Long> streetBills(int n, int[] rate, int[][] ops) {
        long[] cost = new long[n + 1], times = new long[n + 1], less = new long[n + 1];
        for (int i = 0; i < n; i++) cost[i + 1] = cost[i] + rate[i];
        List<Long> out = new ArrayList<>();
        for (int[] op : ops) {
            int l = op[1], r = op[2];
            if (op[0] == 1) {
                long x = op[3];
                add(times, l, x);
                add(times, r + 1, -x);
                add(less, l, x * cost[l - 1]);
                add(less, r + 1, -x * cost[r]);  // viz: order
            } else {
                out.add(bill(times, less, cost, r) - bill(times, less, cost, l - 1));  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] rate = new int[n];
        for (int i = 0; i < n; i++) rate[i] = in.nextInt();
        int[][] ops = new int[q][4];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            int size = op[0] == 1 ? 4 : 3;
            for (int k = 1; k < size; k++) op[k] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : streetBills(n, rate, ops)) sb.append(v).append('\n');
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
