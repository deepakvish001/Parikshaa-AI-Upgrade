import java.io.*;
import java.util.*;

public class Main {
    // Sum of the lower middle score after every batter. The sum can reach 10^11: long.
    static long middleSum(int[] scores) {
        // low: the smaller half. Java's PriorityQueue is a MIN-heap by default, so reverseOrder()
        // makes it a max-heap. high: the bigger half, the default min-heap.
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();
        long total = 0;
        for (int x : scores) {
            if (low.isEmpty() || x <= low.peek()) low.add(x);
            else high.add(x);
            if (low.size() > high.size() + 1) {
                high.add(low.poll());  // viz: move
            } else if (high.size() > low.size()) {
                low.add(high.poll());  // viz: move
            }
            int mid = low.peek();
            total += mid;  // viz: middle
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = in.nextInt();
        System.out.println(middleSum(scores));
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
