import java.io.*;
import java.util.*;

public class Main {
    // A set of small numbers that knows ranks: a Fenwick tree with one flag a number.
    static class Ranked {
        final int m;
        int size = 0, high = 1;
        final int[] tree;
        final boolean[] has;

        Ranked(int m) {
            this.m = m;
            tree = new int[m + 1];
            has = new boolean[m];
            while (high * 2 <= m) high *= 2;
        }

        void put(int i, boolean on) {
            if (has[i] == on) return;
            has[i] = on;
            int step = on ? 1 : -1;
            size += step;
            for (int at = i + 1; at <= m; at += at & -at) tree[at] += step;
        }

        int rankOf(int i) {
            int total = 0;
            for (int at = i; at > 0; at -= at & -at) total += tree[at];
            return total;
        }

        int kth(int k) {
            int at = 0;
            for (int step = high; step > 0; step /= 2)
                if (at + step <= m && tree[at + step] <= k) {
                    at += step;
                    k -= tree[at];
                }
            return at;
        }
    }

    static int[] parent;
    static long unions;

    static int root(int a) {
        while (parent[a] != a) a = parent[a] = parent[parent[a]];
        return a;
    }

    static void join(int a, int b) {
        a = root(a);
        b = root(b);
        if (a != b) {
            parent[a] = b;
            unions++;
        }
    }

    static int below(long[] levels, int m, long v) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (levels[mid] < v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long closedPlots(long[] x1, long[] y1, long[] x2, long[] y2) {
        int n = x1.length;
        java.util.ArrayList<long[]> events = new java.util.ArrayList<>();
        java.util.TreeSet<Long> heights = new java.util.TreeSet<>();
        for (int i = 0; i < n; i++) {
            if (y1[i] == y2[i]) {
                events.add(new long[] {Math.min(x1[i], x2[i]), 0, i});
                events.add(new long[] {Math.max(x1[i], x2[i]), 2, i});
                heights.add(y1[i]);
            } else {
                events.add(new long[] {x1[i], 1, i});
            }
        }
        events.sort((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        int m = heights.size(), c = 0;
        long[] levels = new long[m];
        for (long v : heights) levels[c++] = v;
        Ranked active = new Ranked(m), loose = new Ranked(m);
        int[] owner = new int[m];
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        unions = 0;
        long meetings = 0;
        for (long[] e : events) {
            int kind = (int) e[1], i = (int) e[2];
            if (kind != 1) {
                int y = below(levels, m, y1[i]);
                int at = active.rankOf(y);
                if (kind == 0) {
                    owner[y] = i;
                    active.put(y, true);
                    loose.put(y, true);
                    if (at > 0) loose.put(active.kth(at - 1), true);
                } else {
                    active.put(y, false);
                    if (loose.has[y]) {
                        loose.put(y, false);
                        if (at > 0) loose.put(active.kth(at - 1), true);
                    }
                }
            } else {
                int lo = active.rankOf(below(levels, m, Math.min(y1[i], y2[i])));
                int hi = active.rankOf(below(levels, m, Math.max(y1[i], y2[i]) + 1));
                if (hi > lo) {
                    meetings += hi - lo;
                    int first = active.kth(lo), last = active.kth(hi - 1);
                    join(i, owner[first]);
                    int k = loose.rankOf(first);
                    while (k < loose.size) {
                        int y = loose.kth(k);
                        if (y >= last) break;
                        join(owner[y], owner[active.kth(active.rankOf(y) + 1)]);
                        loose.put(y, false);
                    }
                }
                long passDone = meetings - unions;  // viz: wall
            }
        }
        return meetings - unions;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x1 = new long[n], y1 = new long[n], x2 = new long[n], y2 = new long[n];
        for (int i = 0; i < n; i++) {
            x1[i] = in.nextLong();
            y1[i] = in.nextLong();
            x2[i] = in.nextLong();
            y2[i] = in.nextLong();
        }
        System.out.println(closedPlots(x1, y1, x2, y2));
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
