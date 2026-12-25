import java.io.*;
import java.util.*;

public class Main {
    static final long NO_WAY = Long.MIN_VALUE;

    // days[i] is {a, p, b, s, lo, hi, h}. Return the largest profit, or NO_WAY if it is impossible.
    static long bestProfit(int[][] days) {
        long low = 0, high = 0;  // the stock can be low..high
        long profit = 0;         // the best profit when the stock is low
        long fee = 0;            // every step in the heaps still has to be lowered by this
        int used = 0;
        long[] left = new long[2 * days.length];  // how many equal steps an entry has
        PriorityQueue<long[]> large = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        PriorityQueue<long[]> small = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int[] d : days) {
            long[] sale = {fee - d[3], used};
            left[used++] = d[2];
            low -= d[2];
            profit += (long) d[2] * d[3];
            long[] purchase = {fee - d[1], used};
            left[used++] = d[0];
            high += d[0];
            large.add(sale);
            large.add(purchase);
            small.add(sale);
            small.add(purchase);
            int lo = d[4], hi = d[5];
            if (high < lo || low > hi) return NO_WAY;
            while (low < lo) {
                long[] step = large.peek();
                int i = (int) step[1];
                long many = Math.min(left[i], lo - low);
                left[i] -= many;
                low += many;
                profit += many * (step[0] - fee);
                if (left[i] == 0) large.poll();
            }
            while (high > hi) {
                int i = (int) small.peek()[1];
                long many = Math.min(left[i], high - hi);
                left[i] -= many;
                high -= many;
                if (left[i] == 0) small.poll();
            }
            fee += d[6];
            profit -= low * d[6];  // viz: night
        }
        return profit;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] days = new int[n][7];
        for (int[] day : days)
            for (int j = 0; j < 7; j++) day[j] = in.nextInt();
        long answer = bestProfit(days);
        System.out.println(answer == NO_WAY ? "IMPOSSIBLE" : Long.toString(answer));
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
