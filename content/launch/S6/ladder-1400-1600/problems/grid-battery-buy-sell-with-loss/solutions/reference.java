import java.io.*;
import java.util.*;

public class Main {
    static long bestProfit(long f, long[] price) {
        PriorityQueue<Long> heap = new PriorityQueue<>();
        long profit = 0;
        for (long p : price) {
            if (!heap.isEmpty() && heap.peek() < p - f) {
                profit += p - f - heap.poll();  // viz: sell
                heap.add(p - f);
            }
            heap.add(p);  // viz: keep
        }
        return profit;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long f = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(bestProfit(f, price));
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
