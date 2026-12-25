import java.io.*;
import java.util.*;

public class Main {
    static void extend(int n, int used, int[] before, int[] order, int size, List<int[]> orders) {
        if (size == n) {
            orders.add(order.clone());
            return;
        }
        for (int i = 0; i < n; i++) {
            if ((used >> i & 1) == 0 && (before[i] & used) == before[i]) {
                order[size] = i + 1;  // viz: take
                extend(n, used | 1 << i, before, order, size + 1, orders);
            }
        }
    }

    // rules[i] is {a, b}: a before b. Return the orders in dictionary order.
    static List<int[]> allOrders(int n, int[][] rules) {
        int[] before = new int[n];
        for (int[] rule : rules) before[rule[1] - 1] |= 1 << (rule[0] - 1);
        int done = 0;
        while (true) {
            int ready = 0;
            for (int i = 0; i < n; i++)
                if ((done >> i & 1) == 0 && (before[i] & done) == before[i]) ready |= 1 << i;
            if (ready == 0) break;
            done |= ready;
        }
        List<int[]> orders = new ArrayList<>();
        if (done == (1 << n) - 1) extend(n, 0, before, new int[n], 0, orders);
        return orders;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        List<int[]> orders = allOrders(n, rules);
        StringBuilder out = new StringBuilder();
        if (orders.isEmpty()) out.append("NONE\n");
        for (int[] order : orders) {
            for (int i = 0; i < n; i++) out.append(order[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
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
