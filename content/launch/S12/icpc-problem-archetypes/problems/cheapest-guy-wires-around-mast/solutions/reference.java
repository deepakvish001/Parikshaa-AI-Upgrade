import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = 1000000000000000000L;

    static class Key implements Comparable<Key> {
        final int half;
        final double ratio;

        Key(long x, long y) {
            half = y > 0 || (y == 0 && x > 0) ? 0 : 1;
            ratio = y == 0 ? Double.NEGATIVE_INFINITY : (double) -x / y + 0.0;
        }

        public int compareTo(Key o) {
            return half != o.half ? Integer.compare(half, o.half) : Double.compare(ratio, o.ratio);
        }
    }

    // {cheapest first, cheapest second, cheapest first-then-second}
    static long[] combine(long[] a, long[] b) {
        return new long[] {Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.min(Math.min(a[2], b[2]), a[0] + b[1])};
    }

    static long cheapestAnchors(long[] xs, long[] ys, long[] costs) {
        TreeMap<Key, Long> cheap = new TreeMap<>();
        for (int i = 0; i < xs.length; i++) {
            cheap.merge(new Key(xs[i], ys[i]), costs[i], Math::min);
            cheap.putIfAbsent(new Key(-xs[i], -ys[i]), NONE);
        }
        int m = cheap.size(), half = m / 2, size = 1;
        long[] cost = new long[m];
        int at = 0;
        for (long value : cheap.values()) cost[at++] = value;
        while (size < 2 * m) size *= 2;
        long[] empty = {NONE, NONE, NONE};
        long[][] tree = new long[2 * size][];
        Arrays.fill(tree, empty);
        for (int k = 0; k < 2 * m; k++) tree[size + k] = new long[] {cost[k % m], cost[(k + half) % m], NONE};
        for (int node = size - 1; node > 0; node--) tree[node] = combine(tree[2 * node], tree[2 * node + 1]);
        long best = NONE;
        for (int a = 0; a < m; a++) {
            if (cost[a] == NONE) continue;
            int start = (a + half) % m;
            int low = start + 1 + size, high = start + half + size;
            long[] left = empty, right = empty;
            for (; low < high; low /= 2, high /= 2) {
                if ((low & 1) == 1) left = combine(left, tree[low++]);
                if ((high & 1) == 1) right = combine(tree[--high], right);
            }
            long total = cost[a] + combine(left, right)[2];
            best = Math.min(best, total);  // viz: try
        }
        List<Long> lines = new ArrayList<>();
        for (int k = 0; k < half; k++)
            if (cost[k] < NONE && cost[k + half] < NONE) lines.add(cost[k] + cost[k + half]);
        Collections.sort(lines);
        if (lines.size() > 1) best = Math.min(best, lines.get(0) + lines.get(1));
        return best < NONE ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] xs = new long[n], ys = new long[n], costs = new long[n];
        for (int i = 0; i < n; i++) {
            xs[i] = in.nextLong();
            ys[i] = in.nextLong();
            costs[i] = in.nextLong();
        }
        System.out.println(cheapestAnchors(xs, ys, costs));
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
