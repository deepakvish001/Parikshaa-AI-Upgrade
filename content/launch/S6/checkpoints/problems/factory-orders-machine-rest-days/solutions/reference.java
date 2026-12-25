import java.io.*;
import java.util.*;

public class Main {
    // orders[i] = {d, v}. Return the largest total pay.
    static long bestProfit(int n, long p, long[][] orders) {
        Arrays.sort(orders, (a, b) -> Long.compare(a[0], b[0]));
        PriorityQueue<Long> heap = new PriorityQueue<>();
        long total = 0;
        for (long[] o : orders) {
            heap.add(o[1]);  // viz: take
            total += o[1];
            if (heap.size() > o[0] - o[0] / p) {
                total -= heap.poll();  // viz: drop
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong();
        long[][] orders = new long[n][2];
        for (int i = 0; i < n; i++) {
            orders[i][0] = in.nextLong();
            orders[i][1] = in.nextLong();
        }
        System.out.println(bestProfit(n, p, orders));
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
