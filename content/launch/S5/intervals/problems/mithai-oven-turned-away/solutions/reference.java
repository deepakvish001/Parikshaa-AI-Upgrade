import java.io.*;
import java.util.*;

public class Main {
    // orders[i] = {l, r} in register order; an order needs one oven during [l, r).
    static int turnedAway(int[][] orders, int k) {
        // Handle orders by start time. Arrays.sort on objects is stable, so equal starts keep the register order.
        int[][] byStart = orders.clone();
        Arrays.sort(byStart, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> busy = new PriorityQueue<>();  // end times of the busy ovens
        int away = 0;
        for (int[] o : byStart) {
            int l = o[0], r = o[1];
            while (!busy.isEmpty() && busy.peek() <= l) busy.poll();  // finished at or before l: free again
            if (busy.size() < k) {
                busy.add(r);  // viz: bake
            } else {
                away += 1;  // viz: away
            }
        }
        return away;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[][] orders = new int[n][2];
            for (int i = 0; i < n; i++) {
                orders[i][0] = in.nextInt();
                orders[i][1] = in.nextInt();
            }
            out.append(turnedAway(orders, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
