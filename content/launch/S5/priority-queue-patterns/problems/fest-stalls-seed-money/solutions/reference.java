import java.io.*;
import java.util.*;

public class Main {
    static long bestMoney(long[] c, long[] p, int k, long w) {
        int n = c.length;
        // Stalls in order of the money they need, so they unlock one by one as the money grows.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(c[x], c[y]));
        // Profits of unlocked stalls, largest on top.
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());
        int ptr = 0;
        for (int r = 0; r < k; r++) {
            // Every stall that needs at most w rupees can be started now.
            while (ptr < n && c[order[ptr]] <= w) {
                int i = order[ptr];
                heap.add(p[i]);  // viz: unlock
                ptr++;
            }
            if (heap.isEmpty()) break;  // nothing can be started, now or later
            long gain = heap.poll();
            w += gain;  // viz: run
        }
        return w;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long w = in.nextLong();
        long[] c = new long[n], p = new long[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(bestMoney(c, p, k, w));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
