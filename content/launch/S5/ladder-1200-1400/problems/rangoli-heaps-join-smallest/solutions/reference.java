import java.io.*;
import java.util.*;

public class Main {
    // Total carrying cost of joining the row until one heap is left. Sums reach about 10^11 and
    // the total about 10^16, so everything is long.
    static long joinCost(long[] w) {
        int n = w.length;
        long[] val = w.clone();
        // The row is a doubly linked list over indexes; a joined heap keeps the left index.
        int[] prv = new int[n], nxt = new int[n];
        for (int i = 0; i < n; i++) {
            prv[i] = i - 1;
            nxt[i] = (i + 1 < n) ? i + 1 : -1;
        }
        boolean[] alive = new boolean[n];
        Arrays.fill(alive, true);
        // Java's PriorityQueue is a min-heap: order by sum, then by the left index (leftmost pair).
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        for (int i = 0; i + 1 < n; i++) heap.add(new long[] {val[i] + val[i + 1], i, i + 1});
        long total = 0;
        int joins = 0;
        while (joins < n - 1) {
            long[] e = heap.poll();
            long s = e[0];
            int l = (int) e[1], r = (int) e[2];
            if (!alive[l] || !alive[r] || nxt[l] != r || val[l] + val[r] != s) {
                continue;  // viz: stale
            }
            val[l] = s;
            alive[r] = false;
            nxt[l] = nxt[r];
            if (nxt[r] != -1) prv[nxt[r]] = l;
            total += s;
            joins++;  // viz: join
            if (prv[l] != -1) heap.add(new long[] {val[prv[l]] + s, prv[l], l});
            if (nxt[l] != -1) heap.add(new long[] {s + val[nxt[l]], l, nxt[l]});
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(joinCost(w));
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
