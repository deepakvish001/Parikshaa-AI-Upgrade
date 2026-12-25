import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest number of orders, or -1.
    static int fewestOrders(long money, long target, long[] need, long[] pay) {
        long[][] order = new long[need.length][];
        for (int i = 0; i < need.length; i++) order[i] = new long[] {need[i], pay[i]};
        java.util.Arrays.sort(order, (a, b) -> Long.compare(a[0], b[0]));
        java.util.PriorityQueue<Long> heap = new java.util.PriorityQueue<>(java.util.Collections.reverseOrder());
        int nxt = 0;
        int done = 0;
        while (money < target) {
            while (nxt < order.length && order[nxt][0] <= money) heap.add(order[nxt++][1]);
            if (heap.isEmpty()) return -1;
            long best = heap.poll();
            money += best;  // viz: take
            done++;
            if (best > 1) heap.add(best / 2);
        }
        return done;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long money = in.nextLong();
        long target = in.nextLong();
        long[] need = new long[n];
        long[] pay = new long[n];
        for (int i = 0; i < n; i++) {
            need[i] = in.nextLong();
            pay[i] = in.nextLong();
        }
        System.out.println(fewestOrders(money, target, need, pay));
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
