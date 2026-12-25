import java.io.*;
import java.util.*;

public class Main {
    static class Branch {
        // the same gains, smallest first and largest first; true gain = stored gain - fall
        PriorityQueue<Long> small = new PriorityQueue<>(2), large = new PriorityQueue<>(2);
        long fall, free, locked, sure;
    }

    // Removes `much` kg from the top of the heap; returns the sum of their stored gains.
    static long take(PriorityQueue<Long> heap, int[] kilos, long much) {
        long got = 0;
        while (much > 0) {
            long code = heap.peek();
            int i = (int) (code & 32767);
            int part = (int) Math.min(much, kilos[i]);
            kilos[i] -= part;
            much -= part;
            got += part * (code >> 15);
            if (kilos[i] == 0) heap.poll();
        }
        return got;
    }

    static final long IMPOSSIBLE = Long.MIN_VALUE;

    // Lists are 1-based. Return the largest profit or IMPOSSIBLE.
    static long leafProfit(int n, int[] stock, int[] price, int[] parent, int[] toll, int[] low, int[] high) {
        int[] kilos = stock.clone();  // what is still free of the leaves of each place
        Branch[] branch = new Branch[n + 1];
        for (int i = 1; i <= n; i++) {
            branch[i] = new Branch();
            branch[i].small.add(price[i] * 32768L + i);
            branch[i].large.add(-price[i] * 32768L + i);
            branch[i].free = stock[i];
        }
        for (int v = n; v > 1; v--) {
            Branch b = branch[v], p = branch[parent[v]];
            if (b.locked > high[v] || b.locked + b.free < low[v]) return IMPOSSIBLE;
            long extra = b.locked + b.free - high[v];
            if (extra > 0) {
                take(b.small, kilos, extra);
                b.free -= extra;
            }
            long more = low[v] - b.locked;
            if (more > 0) {
                b.sure += -take(b.large, kilos, more) - more * b.fall;
                b.locked += more;
                b.free -= more;
            }
            b.fall += toll[v];
            b.sure -= toll[v] * b.locked;
            Branch big = p.small.size() < b.small.size() ? b : p, tiny = big == p ? b : p;
            big.locked += tiny.locked;
            big.sure += tiny.sure;
            big.free += tiny.free;
            for (long code : tiny.small) {
                long gain = (code >> 15) + big.fall - tiny.fall;
                int i = (int) (code & 32767);
                if (kilos[i] == 0) continue;
                big.small.add(gain * 32768 + i);
                big.large.add(-gain * 32768 + i);
            }
            branch[parent[v]] = big;
            branch[v] = null;  // viz: road
        }
        int profit = (int) branch[1].sure;
        for (long code : branch[1].small)
            profit += Math.max(0, (code >> 15) - branch[1].fall) * kilos[(int) (code & 32767)];
        return profit;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] stock = new int[n + 1], price = new int[n + 1], parent = new int[n + 1];
        int[] toll = new int[n + 1], low = new int[n + 1], high = new int[n + 1];
        for (int i = 1; i <= n; i++) stock[i] = in.nextInt();
        for (int i = 1; i <= n; i++) price[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            toll[i] = in.nextInt();
            low[i] = in.nextInt();
            high[i] = in.nextInt();
        }
        long profit = leafProfit(n, stock, price, parent, toll, low, high);
        System.out.println(profit == IMPOSSIBLE ? "IMPOSSIBLE" : String.valueOf(profit));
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
