import java.io.*;
import java.util.*;

public class Main {
    // Returns the rider of each order.
    static int[] assignRiders(int k, long[] t, long[] d) {
        PriorityQueue<Integer> free = new PriorityQueue<>();
        PriorityQueue<long[]> busy = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int r = 1; r <= k; r++) free.add(r);
        long clock = 0;
        int[] riders = new int[t.length];
        for (int i = 0; i < t.length; i++) {
            clock = Math.max(clock, t[i]);
            if (free.isEmpty() && busy.peek()[0] > clock) clock = busy.peek()[0];
            while (!busy.isEmpty() && busy.peek()[0] <= clock) free.add((int) busy.poll()[1]);
            int rider = free.poll();
            busy.add(new long[] {clock + d[i], rider});
            riders[i] = rider;  // viz: give
        }
        return riders;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), n = in.nextInt();
        long[] t = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int rider : assignRiders(k, t, d)) out.append(rider).append(' ');
        System.out.println(out.toString().trim());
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
