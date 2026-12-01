import java.io.*;
import java.util.*;

public class Main {
    // The row is a doubly linked list (prv / nxt). Every pair of neighbours goes into a min-heap
    // as (difference, left, right); the left index breaks ties, because the row keeps its order.
    // A heap entry is stale once one of its two students has left; it is skipped when popped.
    static int[][] partnerPairs(long[] h) {
        int n = h.length;
        int[] prv = new int[n], nxt = new int[n];
        for (int i = 0; i < n; i++) {
            prv[i] = i - 1;
            nxt[i] = i + 1 < n ? i + 1 : -1;
        }
        boolean[] alive = new boolean[n];
        Arrays.fill(alive, true);
        // entries {difference, left, right}, ordered by difference, then by the left index
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        for (int i = 0; i + 1 < n; i++) heap.add(new long[] {Math.abs(h[i + 1] - h[i]), i, i + 1});
        int leftInRow = n;
        int[][] pairs = new int[n / 2][];
        int cnt = 0;
        while (leftInRow >= 2) {
            long[] e = heap.poll();
            int l = (int) e[1], r = (int) e[2];
            if (!(alive[l] && alive[r])) {
                int stale = l;  // viz: stale
                continue;
            }
            pairs[cnt++] = new int[] {l + 1, r + 1};  // viz: pair
            alive[l] = alive[r] = false;
            leftInRow -= 2;
            int p = prv[l], q = nxt[r];
            if (p != -1) nxt[p] = q;
            if (q != -1) prv[q] = p;
            if (p != -1 && q != -1) {
                heap.add(new long[] {Math.abs(h[q] - h[p]), p, q});  // viz: close
            }
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int[] pr : partnerPairs(h)) out.append(pr[0]).append(' ').append(pr[1]).append('\n');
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
