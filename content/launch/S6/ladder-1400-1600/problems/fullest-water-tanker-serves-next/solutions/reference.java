import java.io.*;
import java.util.*;

public class Main {
    // Returns the tanker that serves each request, or 0.
    static int[] serveRequests(long r, int T, long[] cap, long[] asks) {
        PriorityQueue<long[]> heap = new PriorityQueue<>(
            (a, b) -> a[0] != b[0] ? Long.compare(b[0], a[0]) : Long.compare(a[1], b[1]));
        for (int j = 0; j < cap.length; j++) heap.add(new long[] {cap[j], j + 1});
        ArrayDeque<int[]> away = new ArrayDeque<>();
        int[] served = new int[asks.length];
        for (int i = 0; i < asks.length; i++) {
            while (!away.isEmpty() && away.peek()[0] <= i) {
                int j = away.poll()[1];
                heap.add(new long[] {cap[j - 1], j});
            }
            if (heap.isEmpty() || heap.peek()[0] < asks[i]) {
                served[i] = 0;  // viz: refuse
                continue;
            }
            long[] top = heap.poll();
            long left = top[0] - asks[i];
            served[i] = (int) top[1];  // viz: give
            if (left < r) away.add(new int[] {i + T + 1, served[i]});
            else heap.add(new long[] {left, top[1]});
        }
        return served;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        long r = in.nextLong();
        int T = in.nextInt();
        long[] cap = new long[m], asks = new long[n];
        for (int j = 0; j < m; j++) cap[j] = in.nextLong();
        for (int i = 0; i < n; i++) asks[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int j : serveRequests(r, T, cap, asks)) out.append(j).append(' ');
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
