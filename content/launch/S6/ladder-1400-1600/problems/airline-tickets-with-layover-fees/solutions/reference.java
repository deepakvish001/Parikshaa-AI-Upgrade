import java.io.*;
import java.util.*;

public class Main {
    // Flight i goes from from[i] to to[i] for price[i]. Returns the answer for airports 1..n.
    static long[] cheapestFares(int n, long[] fee, int[] from, int[] to, long[] price) {
        int m = from.length;
        int[] head = new int[n + 1], next = new int[m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[from[i]];
            head[from[i]] = i;
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long cost = top[0];
            int u = (int) top[1];
            if (best[u] >= 0) continue;
            best[u] = cost;  // viz: settle
            long extra = u != 1 ? fee[u - 1] : 0;
            for (int e = head[u]; e >= 0; e = next[e])
                if (best[to[e]] < 0) heap.add(new long[] {cost + extra + price[e], to[e]});
        }
        return Arrays.copyOfRange(best, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] fee = new long[n], price = new long[m];
        int[] from = new int[m], to = new int[m];
        for (int i = 0; i < n; i++) fee[i] = in.nextLong();
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
            price[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long x : cheapestFares(n, fee, from, to, price)) out.append(x).append(' ');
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
