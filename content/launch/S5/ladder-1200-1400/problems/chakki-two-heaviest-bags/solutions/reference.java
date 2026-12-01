import java.io.*;
import java.util.*;

public class Main {
    static long[] millBags(long[] w) {
        // Java's PriorityQueue is a MIN-heap by default: reverseOrder() makes peek() the heaviest bag.
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (long x : w) heap.add(x);
        long rounds = 0;
        while (heap.size() >= 2) {
            long x = heap.poll();  // the heaviest bag
            long y = heap.poll();  // the second heaviest, y <= x
            rounds++;  // viz: pick
            if (x == y) {
                continue;  // viz: equal
            }
            heap.add(x - y);  // viz: back
        }
        long last = heap.isEmpty() ? 0 : heap.peek();
        return new long[] {rounds, last};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        long[] res = millBags(w);
        System.out.println(res[0] + " " + res[1]);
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
